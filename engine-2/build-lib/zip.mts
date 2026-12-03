/**
 * A zip archive written with nothing but node's zlib - for the package of the snapshots.
 *
 * A plain zip without ZIP64: up to 65535 files and 4 GiB, far more than the snapshots need. The
 * names are stored as UTF-8, and with the permissions 0644, so `unzip` on Linux makes ordinary files
 * of them.
 */
import fs from 'node:fs';
import zlib from 'node:zlib';

export interface ZipEntry {
    /** the name in the archive, with forward slashes */
    name: string;
    /** the file on the disk */
    file: string;
}

/** the largest size and offset a zip without ZIP64 can hold */
const LIMIT = 0xffffffff;
/** bit 11 of the flags: the name is UTF-8 */
const UTF8 = 0x0800;
/** version 2.0 - deflate */
const VERSION = 20;

/** date and time in the form of DOS, as a zip keeps them - local time, two seconds exact */
function dosDateTime(date: Date): { time: number; day: number } {
    const year = Math.min(2107, Math.max(1980, date.getFullYear()));
    return {
        time: (date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >> 1),
        day: ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate(),
    };
}

/**
 * Writes the files into a zip archive. It is written aside and moved over at the end, so a reader
 * never finds half an archive under the name.
 *
 * @param target the archive
 * @param entries the files, in the order they go into it
 * @returns the size of the archive and what its files take unpacked
 */
export function writeZip(target: string, entries: ZipEntry[]): { bytes: number; unpacked: number } {
    if (entries.length > 0xffff) {
        throw new Error(`${entries.length} files are too many for a zip without ZIP64`);
    }
    const temporary = `${target}.tmp`;
    const fd = fs.openSync(temporary, 'w');
    const central: Buffer[] = [];
    let offset = 0;
    let unpacked = 0;
    const write = (buffer: Buffer): void => {
        for (let done = 0; done < buffer.length;) {
            done += fs.writeSync(fd, buffer, done, buffer.length - done);
        }
        offset += buffer.length;
    };

    try {
        for (const entry of entries) {
            const data = fs.readFileSync(entry.file);
            const deflated = zlib.deflateRawSync(data, { level: zlib.constants.Z_BEST_COMPRESSION });
            // what does not get smaller is stored as it is
            const method = deflated.length < data.length ? 8 : 0;
            const stored = method ? deflated : data;
            const crc = zlib.crc32(data);
            const name = Buffer.from(entry.name, 'utf-8');
            const { time, day } = dosDateTime(fs.statSync(entry.file).mtime);
            if (offset > LIMIT || data.length > LIMIT) {
                throw new Error(`${entry.name}: the archive grows beyond 4 GiB, which needs ZIP64`);
            }

            const local = Buffer.alloc(30);
            local.writeUInt32LE(0x04034b50, 0);
            local.writeUInt16LE(VERSION, 4);
            local.writeUInt16LE(UTF8, 6);
            local.writeUInt16LE(method, 8);
            local.writeUInt16LE(time, 10);
            local.writeUInt16LE(day, 12);
            local.writeUInt32LE(crc, 14);
            local.writeUInt32LE(stored.length, 18);
            local.writeUInt32LE(data.length, 22);
            local.writeUInt16LE(name.length, 26);
            // 28: no extra field

            const header = Buffer.alloc(46);
            header.writeUInt32LE(0x02014b50, 0);
            // made by Unix, so the permissions in the external attributes count
            header.writeUInt16LE((3 << 8) | VERSION, 4);
            header.writeUInt16LE(VERSION, 6);
            header.writeUInt16LE(UTF8, 8);
            header.writeUInt16LE(method, 10);
            header.writeUInt16LE(time, 12);
            header.writeUInt16LE(day, 14);
            header.writeUInt32LE(crc, 16);
            header.writeUInt32LE(stored.length, 20);
            header.writeUInt32LE(data.length, 24);
            header.writeUInt16LE(name.length, 28);
            // 30 to 37: no extra field, no comment, disk 0, no internal attributes
            header.writeUInt32LE((0o100644 << 16) >>> 0, 38);
            header.writeUInt32LE(offset, 42);
            central.push(header, name);

            write(local);
            write(name);
            write(stored);
            unpacked += data.length;
        }

        const directory = Buffer.concat(central);
        if (offset > LIMIT) {
            throw new Error('the archive grows beyond 4 GiB, which needs ZIP64');
        }
        const end = Buffer.alloc(22);
        end.writeUInt32LE(0x06054b50, 0);
        // 4, 6: disk 0
        end.writeUInt16LE(entries.length, 8);
        end.writeUInt16LE(entries.length, 10);
        end.writeUInt32LE(directory.length, 12);
        end.writeUInt32LE(offset, 16);
        // 20: no comment
        write(directory);
        write(end);
    } catch (error) {
        fs.closeSync(fd);
        fs.rmSync(temporary, { force: true });
        throw error;
    }
    fs.closeSync(fd);
    fs.renameSync(temporary, target);
    return { bytes: offset, unpacked };
}
