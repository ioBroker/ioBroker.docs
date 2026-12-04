---
title: IoT Cloud (integration with ioBroker and Alexa/Google Home)
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/cloud/iot.md
hash: WE+ZbYamb48rurKIe2AGFuBX4lW1twHU4gQCgA7Uxno=
---
# IoT Cloud (integration with ioBroker and Alexa/Google Home)

Origin: <https://forum.iobroker.net/topic/17834/ank%C3%BCndigung-weihnachtsaktion-assistenten-service-iobroker-iot-reloaded-alexa-und-services>

Controlling your devices via Alexa is easier than ever.
Here you can learn how to use the cloud adapter for a seamless connection with Alexa,
so that your home becomes smarter. Unfortunately, it has turned out
that the existing solutions cannot always keep up with the growing number of users.
That is why we are introducing the IoT service, a future-proof solution
developed specifically for smooth integration with Alexa and other assistants.

To make sure that the setup of the IoT instance and the connection to it work,
the new assistant license package can only be purchased once a connection has been successfully established,
the link has been successful, and control of at least one device has worked.
So don't be surprised that nothing is available in the `Pro-Cloud-Account`.

Therefore, please follow the updated instructions first:

1. If you don't have a Pro account yet, first register an account at <https://iobroker.pro/intro>.
   Otherwise, simply use the existing `Pro-Account`.

Newly created accounts have a 7-day "trial version" of the assistant license with a limit of 20,000 requests per month.
A purchased assistant license starts immediately, so no remaining days are taken into account!
After the 7 days have expired without purchasing an assistant license, up to 20 requests per day are transmitted free of charge.
After that, it is blocked for the day.

Existing Pro accounts without a license can also test the assistant package
for 7 days when the campaign starts - these 7 days begin when the IoT service user is created by entering the login data in the IoT adapter.

Pro accounts with an existing assistant or remote access license also have 20,000 requests per month.

2. Then install the `ioBroker.IoT` adapter from the normal repository - simply filter for "IoT".
   In the adapter configuration, please enter the login data from <https://iobroker.pro> (e-mail in lowercase and password! No app key or anything like that!).
   The buttons "Get new connection certificates" or "Recreate IoT credentials" are only needed in case of errors.

If the IoT adapter is already installed, please check whether updates are available and update to at least 0.2.2.

![Configuration](../../de/cloud/media/iot_settings.png)

Furthermore, make all the necessary settings here and check smart devices.

It is also recommended to create groups in the ioBroker IoT adapter rather than at Amazon,
since groups at Amazon cause unnecessary traffic, because Amazon sends a separate control command for each device!

Another advantage is that the groups are retained when the Amazon account is set up again.

3. The adapter should now connect to the IoT service and turn green.
   If that doesn't work and the adapter is, for example, yellow, please check the log file and look at the FAQ below.
   Restarting the instance can also help.
   Most of the time it is simple things such as incorrect login data (note: upper and lower case also matter!).
   The error messages in the log have been improved and should now better explain what the problem is.

4. After the first connection, an Alexa account is automatically created with the same password as for ioBroker.pro.
   The ioBroker.iot instance must be "green".

5. It may happen that passwords containing the `#` symbol don't work yet.
   This problem is being investigated, so please don't use the `#` symbol in the password.

6. Then install the new "ioBroker.assistant" [skill](https://www.amazon.de/ioBroker-ioBroker-assistant/dp/B0FJHBXDZ4) and click "Enable".
   The login form of the IoT service should then appear.
   Use the e-mail address and password of the Pro cloud account here.

**Please write the login in lowercase: `MyEmail@gmx.de` is wrong; `myemail@gmx.de` is correct!**

Anyone who already uses the IoT services (earlier or with the custom skill) simply logs in
directly with their IoT access data when enabling the skill.

!> The old skill `iobroker.iot` has been discontinued; ioBroker.assistant is the official Alexa skill. Anyone switching from the old skill must have the devices searched for again in the Alexa app after the switch and set up their routines again.

![Login](../../de/cloud/media/iot_login.png)

After a successful login, a success message appears and the skill is enabled.
If not, please check the access data and try again.

6. Now Amazon should offer you the device search.
   Once it has run, all devices stored in the IoT adapter should also be found in Amazon.

7. Please now check whether your devices can be switched by voice or via the Alexa app.
   This step is important, and at least one switching action must have succeeded before you can continue with the next step!

8. Now it's best to go to Amazon and give the skill 5 stars right away, since everything worked :)
   Good reviews (genuine ones of course, this is not a call to fake reviews!) and therefore the skill's ranking
   also have a certain influence on the costs of the Amazon services used by the IoT service!

9. So, if you have successfully connected the IoT adapter, activated the skill and can control your devices, you now need to decide whether you want to buy the assistant package as part of the Christmas promotion, or whether the 20 requests per day might even be enough for you.
   If you want to buy the package, please go to <https://iobroker.pro> in your browser and log in there with your Pro cloud access data.
   If you don't see a menu, click the avatar icon at the top right and then select "Remote Access" in the menu.

Remote access (remote) to admin and the editors does not work with this license!

It is also not possible to upgrade to Remote later. That would then require purchasing a new Remote license.

If you need full remote access (including the editors) to ioBroker, you can also buy the Remote license (at a price of 5.49 EUR/month or, for example, 44.99 EUR/year (= 3.75 EUR/month)). Smart assistant support (Alexa, Google Home) is automatically included there.

An overview of the licenses and features can be found in the following table:

| Features / License                     |                  | without license  | Smart assistant license | Remote access license |
| -------------------------------------- | ---------------- | ---------------- | ----------------------- | --------------------- |
|                                        | **iobroker.net** | **iobroker.pro** | **iobroker.pro**        | **iobroker.pro**      |
| Alexa Skills                           | -                | 20 requests/day  | 20,000 requests/month   | 20,000 requests/month |
| Google Home                            | -                | 20 requests/day  | 20,000 requests/month   | 20,000 requests/month |
| Remote access vis(2) (not editable)    | ✓                | -                | -                       | ✓                     |
| Remote access admin, vis(2) (editable) | -                | -                | -                       | ✓                     |
| Service (POST call)                    | -                | ✓                | ✓                       | ✓                     |
| Service (POST/GET call)                | -                | -                | ✓                       | ✓                     |

The requests are shared between all services used by the user. That means if 10,000 requests are made to Alexa and 10,000 to Google Home with the Smart assistant license, then the 20,000 requests are used up.

For remote access, the `ioBroker.cloud` adapter is required. For all other features, the `ioBroker.iot` adapter is required.

The smart assistant license costs 15.99 EUR for 6 months (2.67 EUR monthly) and 23.99 EUR for one year (1.99 EUR monthly).

The prices may still change, depending on how the more precise operating costs for the required infrastructure develop!

## Troubleshooting

If the ioBroker.pro password does not work in the Alexa skill, please check the following:

- the `ioBroker.iot` adapter is installed and the instance is "green",
- the login was entered in lowercase letters,
- the password does not contain the `#` character,
- If none of this helps, please press this button:
  ![Recreate](../../de/cloud/media/iot_passwort.png)
- The ports for communication (outgoing) are not blocked in the firewall: 443, 8443 and 8883.

After that, ioBroker.iot should restart by itself and then try to activate the ioBroker.iot skill again.