---
title: docker
lastChanged: 18.12.2026
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/install/docker.md
hash: PSULrf3aILiT92Eyk3H6etjS22YcLnMk7UmTgbEJpgA=
---
# ioBroker under Docker

Docker puts ioBroker into a container: a self-contained package with everything it needs. The host system remains clean, and the container can be replaced without losing the configuration.

The image is maintained by **buanet** , not by the ioBroker project itself. It is the only one supported in the forum, and its [official documentation](https://docs.buanet.de/de/iobroker-docker-image/) is more comprehensive than this page – it covers everything about environment variables, time zone, permissions, and the intricacies of each adapter.

Docker is worthwhile if you already have a Docker host or a NAS. For your first ioBroker installation on your own device [, installing it under Linux](/docs/install/linux.md) is the quicker route – one less layer to get in the way in case of errors.

## Requirements

Before installation, check whether the system meets the [requirements](/docs/install/requirements.md) . The same values apply to the container as to a normal installation, plus whatever the host system itself requires.

## The fastest way

```bash
docker run -p 8081:8081 --name iobroker \
  -v iobrokerdata:/opt/iobroker \
  buanet/iobroker:latest
```

After that, the surface is under `http://<adresse-des-hosts>:8081` reachable.

## Using docker compose

For continuous operation, a Compose file is the better choice because the settings are stored in one place and can be easily reviewed:

```yaml
services:
  iobroker:
    image: buanet/iobroker:latest-v11
    container_name: iobroker
    restart: always
    ports:
      - "8081:8081"
    volumes:
      - iobrokerdata:/opt/iobroker

volumes:
  iobrokerdata:
```

## The three sticking points

### The volume is the installation

Everything that makes ioBroker what it is – configuration, adapters, database, scripts – lies under `/opt/iobroker` Without a volume at this location, everything will be lost the next time the container is replaced.

A container is not a storage location. The container is replaced, the volume remains – that's the whole point. Anyone who forgets the volume will notice it during the first update.

### A fixed day instead `latest`

`latest` It always points to the latest version, even across version jumps. Next `docker pull` This means a major version can be advanced without anyone having decided to do so. For a system that is intended to run, a tag with a major version or a fixed version is the right choice. The buanet documentation explicitly recommends this. The major version of the image in September 2026 was 11, and the tag is named accordingly. `latest-v11`.

### The network

In normal bridge mode, the container only sees the home network via forwarded ports. This is sufficient for most adapters. However, it's **not** sufficient where devices are searched for on the network – anything that uses broadcast or multicast: Philips Hue, Sonos, Chromecast, and the device search in the admin panel. Such adapters require host mode or a MACVLAN network.

Similarly, any connected hardware – a Zigbee stick, a CUL – must be explicitly passed through to the container.

<a id="docker-update-from-admin"></a>

## Update the container from the admin

!> Only available from js-controller 8.1 onwards, together with the admin, which is released with 8.1.
Until then, a new image is pulled by hand, as described under
[Updating](/docs/install/update.md).

A container cannot replace its own image. To do that, it has to be stopped and recreated, and that can only be done from outside. This is handled by the [iob-docker-agent](https://github.com/ioBroker/iob-docker-agent): it runs as its own container alongside ioBroker on the same Docker host and updates the ioBroker container to the latest image for its tag when triggered from the admin.

The agent is included in the Compose file:

```yaml
services:
  iobroker:
    # ... wie bisher

  iob-docker-agent:
    image: ghcr.io/iobroker/docker-agent:latest
    container_name: iob-docker-agent
    restart: unless-stopped
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
    read_only: true
    cap_drop: [ALL]
    security_opt: [no-new-privileges:true]
```

It needs no port and no network and works in bridge mode, host mode and with MACVLAN alike. ioBroker and the agent communicate via small files in `iobroker-data/docker-agent`, which the agent reads and writes through the Docker API. Prerequisites are the buanet image (`buanet/iobroker` or `iobroker/iobroker`), js-controller 8.1 or newer in the container, and Docker 20.10 or newer on the host. Whether the agent has found the container is shown by `docker logs iob-docker-agent`.

Every six hours the agent checks whether a newer image exists for the container's tag. If so, the admin shows a container icon for the host. Clicking **Update container** first offers a backup. After that:

1. The agent pulls the new image and stops the container. ioBroker shuts down as usual in the process.
2. It renames the old container and creates a new one with the same settings: name, volumes, ports, passed-through devices, networks, self-set environment variables and the Docker Compose labels.
3. It waits until js-controller is running in the new container, for at most 20 minutes. Then it removes the old container and the old image.

If ioBroker does not start in the new container, the agent puts the old one back into operation, and the admin reports the error. During this time ioBroker is unreachable for some minutes, and so is the admin.

The update stays with the tag the container was created with: `latest-v11` brings the latest version of major version 11, but not a new major version. Containers that were started with `--rm` or via a checksum (`@sha256:...`) instead of a tag are not updated by the agent.

!> Access to the Docker socket means root rights on the host. For this reason, only the agent receives the socket, never the ioBroker container. The agent can do nothing beyond checking for a newer image and updating the ioBroker container to it. Its settings and securing via a socket proxy are described in its [description](https://github.com/ioBroker/iob-docker-agent).

## Secure

The backup system is working as usual: `iob backup` The file is stored in the container, and the resulting file resides in the volume. Anyone who backs up the volume has everything. Additionally, the _backitup_ adapter is worthwhile, as it can schedule backups and perform them remotely.

## Read more

- [Official documentation of the image](https://docs.buanet.de/de/iobroker-docker-image/)
- [Requirements](/docs/install/requirements.md)
- [Update](/docs/install/update.md)
- [iob-docker-agent](https://github.com/ioBroker/iob-docker-agent)