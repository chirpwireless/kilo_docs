---
description: Kilo IoT Server changelog with Scale Log release notes for each version, feature summaries, and doc links.
---

# Changelog

<details>

<summary>Scale Log. Release 3.14.0</summary>

<figure><img src="../.gitbook/assets/Kilo_Scale_Log_Release_3.14.0.jpg" alt="Kilo IoT Server 3.14.0 release banner"><figcaption></figcaption></figure>

Release 3.14.0 makes it easier to connect the equipment you already have. If your machines and sensors send their measurements to a server of your own, Kilo can now read them from there. Alarm messages now tell you how often they will repeat and how to stop them. And when you need another sensor, you can ask Kilo AI which one to buy.

***

#### What's in This Release

* **Connect your own MQTT broker** — Many machines and sensors send their measurements to a server called an MQTT broker. If your company already has one that can be reached over the internet, Kilo can now read the measurements from it. You do not have to change anything on your equipment.
* **Alarms now say how often they repeat** — Some alarms send you a reminder, for example every hour, until you mark them as resolved. Until now, a reminder looked as if Kilo had sent the same message twice by mistake. Now each message says how often it repeats and how to stop it. Reminders also stop when you turn the alarm off on the Alarm page. Before, they went on.
* **Ask Kilo AI which sensor to buy** — Tell Kilo AI, the chat assistant in Kilo, what you want to measure, for example the temperature in a server room. It shows you sensors that fit, with a photo and a link to our store.
* **Guests see sensor values in your 3D building** — In Kilo you can send somebody a link to one of your dashboards, protected by a password, for example to a tenant who has no Kilo account. If this dashboard shows your building in 3D, the tenant now sees the sensor values in it too. Before, the values could be missing.
* **Mistakes in a rule are found before it runs** — For some rules you write a short formula, for example so that the alarm comes only after 10 in the evening. If the formula has a mistake because of which it can never work, Kilo now tells you when you press Save and explains what is wrong. Before, you got no warning, and the alarm never came.
* **Cameras on a videowall no longer overlap** — A videowall shows several cameras side by side on one screen. On a laptop, one camera could cover another. Now you always see all of them.
* **See how long a canceled plan still works** — If you cancel your paid plan, the Subscription page now shows the day until which you can use it. So you know that the cancellation worked.
* **Smaller improvements** — If you set up a new command for a device in Kilo, for example to switch on a pump, you can now use it right away. Before, it could get lost within the first few seconds. We also improved the protection of your sign-in and of API keys, the access keys for other programs.

***

**Connect your own MQTT broker, for example the one in your warehouse**

MQTT is a common way for machines and sensors to send their measurements. They send them to a server called a broker, and other programs read them from there. Many companies already have such a server, for example in a factory or a warehouse.

Until now, only some customers could connect their own broker to Kilo. Now everyone can. Enter the address of your broker and the sign-in details, and Kilo reads the measurements from it. Your equipment stays as it is, and the programs that already use the broker continue to work.

For example, the temperature sensors in your warehouse already send to your broker. Connect it once, add the sensors in Kilo, and you can see them on your screens and get alarms. It also works in the other direction: when you press a button in Kilo to switch on a pump, Kilo sends the command to your broker.

Kilo must be able to reach your broker over the internet. You can connect up to 10 brokers.

<figure><img src="../.gitbook/assets/kilo-external-mqtt-warehouse.jpg" alt="The Add external MQTT connector window in Kilo, filled in for a warehouse broker: name, broker address, encryption switched on and the topic warehouse"><figcaption><p>The address of your broker, what Kilo should read, and how it signs in.</p></figcaption></figure>

[→ Connect your own MQTT broker](../kilo-iot-server/connectors/mqtt/external-mqtt.md)

***

**Alarms now say how often they repeat, for example every hour**

You can set an alarm in Kilo so that it reminds you until somebody takes care of the problem. Until now, the reminder looked exactly like the first message. It was easy to think that Kilo had sent it twice by mistake.

Now each message ends with a sentence such as "This alarm repeats every hour until someone marks it as resolved." So you know why you got the message again, and what to do: open the alarm in Kilo and press **Mark as resolved**.

Switching an alarm off now also stops its reminders. Before, an alarm that had already started went on sending messages.

Learn more: [Repeating alarms](../kilo-iot-server/alarm/notification-rules.md#custom-notification-interval)

***

**Ask Kilo AI which sensor to buy, for example for a server room**

Kilo AI is the chat assistant inside Kilo. You can ask it which sensor you need, but until now it often found nothing or answered "No answer came. Please ask again."

Now it searches our store and shows you the sensors that fit, each with a photo, a short description and a link. The ones that fit best are marked **Recommended**.

For example, ask "Which sensor can I buy to measure temperature and humidity in a server room?" Kilo AI explains the differences, and you open the product with one click. The product texts come from our store, so some of them are in German.

<figure><img src="../.gitbook/assets/kilo-ai-sensor-to-buy.jpg" alt="Kilo AI answers which sensor to buy for a server room: a short comparison and a product card marked Recommended, with photo, description and the link Open in catalog"><figcaption><p>Kilo AI compares sensors for a server room. This one is marked as recommended, and the link opens it in the store.</p></figcaption></figure>

[→ Ask Kilo AI which sensor to buy](../kilo-iot-server/ai-assistant/building-with-ai.md)

***

**Guests see sensor values in your 3D building when you share a dashboard**

A dashboard is a screen in Kilo on which you put together your charts and values. You can send a link to it to somebody who has no Kilo account, for example a tenant or a service company. They open it with a password that you choose.

A dashboard can also show your building in 3D, with the sensor values in the rooms. Until now, guests could see the building but no values, unless the same sensors were also shown somewhere else on the dashboard. Now they see the same values as you. This also works for values that you placed on a picture, such as a floor plan.

Guests still see only what is on the shared dashboard, nothing else from your account.

Learn more: [Sharing dashboards](../kilo-iot-server/dashboards/sharing-dashboards.md)

***

**Mistakes in a rule are found before it runs, with a hint how to fix them**

In Kilo you can write rules. A rule is an instruction such as "if the cold store is too warm, send me an alarm". Some rules contain a small formula, for example to send the alarm only after 10 in the evening.

Until now, Kilo also saved a formula that could never work. The rule looked fine, but the alarm did not come. Now Kilo checks the formula when you press **Save**. If it can never work, you see what is wrong and often the correct way to write it. Your draft is kept, and you can start the rule as soon as the formula is right.

<figure><img src="../.gitbook/assets/kilo-rule-formula-hint.jpg" alt="The rule editor in Kilo after pressing Save: a red message says that the formula for the time of day cannot run and shows the correct way to write it"><figcaption><p>This formula should allow the alarm only after 10 in the evening. Kilo shows how to write it correctly.</p></figcaption></figure>

[→ Use the time of day in a rule](../kilo-iot-server/rules-engine/cel-reference.md)

***

**Cameras on a videowall no longer overlap in a smaller window**

If you connected cameras to Kilo, you can put several of them side by side on one screen. In Kilo this is called a videowall. When you arranged the cameras on a large screen and then opened the videowall on a laptop, one camera could cover another. Now all cameras stay next to each other. They only become smaller.

You can also take a camera out of the middle and add another one in its place. Before, such a change could not be saved.

Learn more: [Videowalls](../kilo-iot-server/lens/videowalls.md)

***

**See how long a canceled plan still works**

When you cancel a paid plan, you can go on using it until the end of the time you paid for. Until now, the Subscription page said nothing about it, so you could not tell whether the cancellation had worked.

Now you see a line such as "Renewal canceled. Your plan stays active until" with the date. If you change your mind and continue the plan, the line disappears.

Learn more: [Subscription](../kilo-iot-server/settings/subscription.md)

***

**Smaller improvements**

* In Kilo you can create commands for a device, for example "Switch on the pump". A new command now works as soon as you have saved it. Before, if you used it within the first few seconds, it could get lost.
* For people who connect other programs to Kilo: an API key, the password for such a program, now opens only the organization it was created for. A program can no longer use it to ask for a list of all your organizations.
* Some customers send measurements through Cloud MQTT, a server that Kilo provides. If a device gets stuck there and sends far too many messages, more than about 160 per second, Kilo skips the extra ones. So it cannot slow down your other devices. Normal installations stay far below this.
* We improved the protection of your sign-in. You do not need to do anything.

</details>

<details>

<summary>Scale Log. Release 3.13.0</summary>

<figure><img src="../.gitbook/assets/Kilo_Scale_Log_Release_3.13.0.jpg" alt="Kilo IoT Server 3.13.0 release banner"><figcaption></figcaption></figure>

Release 3.13.0 helps you notice problems sooner and get fewer false alarms. Your rules can now start at a set time, such as every morning at 7, and use the average of a whole day instead of a single measurement. The Devices page now shows you which devices stopped sending data. And your organization is better protected: it can no longer be handed over to someone else without signing in again.

***

#### What's in This Release

* **Check a measurement at a set time** — Kilo can now look at a measurement at the time you choose, such as the cold room temperature every morning at 7, and send you an alarm if it is too high.
* **Fewer false alarms** — Someone opens the cold room door and the temperature jumps for a minute. You can now tell Kilo to look at the average of the last 24 hours, so a short jump does not cause an alarm.
* **Get the alarm even for quick changes** — Until now, Kilo could skip a measurement that came less than 10 seconds after the previous one. Now it checks every measurement, so a sudden water leak is not missed.
* **See at a glance which devices went silent** — The list of your devices has two new buttons. "Silent" shows devices that stopped sending measurements, for example because the battery is empty. "No data" shows devices that have not sent any yet.
* **Show only some of your devices** — If you group your devices in Kilo, for example one group per building, you can now choose a group and see only the devices in it. You can also find a device by its ID number.
* **Easy-to-understand messages** — When you switch on a pump from Kilo, you now see in plain words what happened to your command, instead of a technical code. Kilo also warns you if the device is offline.
* **Extra protection for your organization** — Your organization in Kilo holds all your devices, data and settings. Before its ownership can go to another person, Kilo now asks the current owner to sign in again.
* **You can now delete your account yourself** — You can delete your own account. The owner can also delete the whole organization, meaning everything your company has in Kilo. In both cases you have seven days to stop the deletion. When an organization is deleted, all its data is erased and its paid plan ends.
* **Smaller improvements** — The chat assistant in Kilo can now find your sensors by name, measurements shown inside the 3D picture of a large building are easier to read, and when you invite a colleague you see what they will have access to.

***

**Check a measurement at a set time, for example every morning at 7**

In Kilo you can write rules. A rule is an instruction such as "if the cold room is warmer than 8 °C, send me an alarm". Until now, a rule started only when a sensor sent a new measurement. Now you can also create rules that start at a set time: every day, on certain weekdays, or once a month.

For example, every morning at 7, before your team arrives, Kilo looks at the latest cold room temperature. If it is above 8 °C, you get an alarm.

<figure><img src="../.gitbook/assets/kilo-rule-set-time.jpg" alt="The Kilo window for choosing when a rule starts: every day at 07:00, with the next three start times"><figcaption><p>Choose the days and the time. Kilo shows when the rule will start next.</p></figcaption></figure>

[→ Start a rule at a set time](../kilo-iot-server/rules-engine/triggers.md)

***

**Fewer false alarms: use the average of a day instead of one measurement**

In Kilo, a rule decides when you get an alarm, for example when the cold room is warmer than 8 °C. If someone leaves the door open for a minute, you can get an alarm although the food is fine. Until now, a rule could not calculate an average. Now you can create a rule that takes all measurements of a period, for example the last 24 hours, and uses their average.

You can also use the lowest or highest value, or the sum, for example to add up the water used in a day. Your existing rules do not change by themselves. You can keep one as a fast alarm for emergencies and add a second one for the daily average. How long the period can be depends on your paid plan.

<figure><img src="../.gitbook/assets/kilo-rule-day-average.jpg" alt="A Kilo rule open in the editor, set to use the average of the last 24 hours of a sensor"><figcaption><p>This rule uses the average of the last 24 hours.</p></figcaption></figure>

[→ Calculate an average in a rule](../kilo-iot-server/rules-engine/node-reference.md)

***

**Get the alarm even if a sensor sends two measurements within seconds**

Imagine a water leak sensor. It reports "dry", and two seconds later it reports "water". Until now, Kilo could skip the second report because it came less than 10 seconds after the first, and you got no alarm. Now Kilo checks every report.

If the sensor reports the same leak several times in a row, you still get one alarm, not one for every report.

Learn more: [Rules Engine](../kilo-iot-server/rules-engine/README.md)

***

**See at a glance which devices stopped sending measurements**

The Devices page in Kilo lists all the sensors and other equipment you connected. Two new buttons above the list show you where to look first.

Press **Silent** to see only the devices that used to send measurements and then stopped. Perhaps the battery is empty. Press **No data** to see only the devices from which Kilo has no measurements yet. Perhaps the installation is not finished. The number on each button tells you how many devices are in that group.

<figure><img src="../.gitbook/assets/kilo-devices-silent-no-data.jpg" alt="The Devices page in Kilo with the No data button pressed: the list shows only the two devices that have not sent any data yet"><figcaption><p>No data is pressed, so the list shows only the devices that have not sent anything yet.</p></figcaption></figure>

[→ Devices](../kilo-iot-server/devices/README.md)

***

**Show only some of your devices, for example everything in one building**

If you have many devices, the full list is long. In Kilo you can put everything that belongs together into one group, for example the water sensors, charts and alarms of one building. On the screen, such a group is called an **application**. Now you can choose an application and see only the devices that belong to it.

You can also show only the devices of one product model, for example when you want to replace all sensors of an old type, or only one connection type, for example all devices that use long-range radio (LoRaWAN). And if you know only the ID number of a device and not its name, type the number into the search field.

<figure><img src="../.gitbook/assets/kilo-devices-add-filter.jpg" alt="The Devices page in Kilo showing only the three devices of the application Building A"><figcaption><p>Only the devices of Building A are shown.</p></figcaption></figure>

[→ Devices](../kilo-iot-server/devices/README.md)

***

**Easy-to-understand messages when you control a device from Kilo**

Some devices can be controlled from Kilo. For example, you press a button on the screen to switch on a pump. Until now, Kilo sometimes answered with a technical code. Now it uses plain words:

* **Pending** means the command is still being sent.
* **Delivered** means it was sent out, but Kilo did not check whether the pump really started.
* **Failed** means the command did not go through.

If the device has not been in contact for a while, you see the message "Device is offline" before you press the button. You can still send the command, but the device may not get it until it is connected again.

<figure><img src="../.gitbook/assets/kilo-command-status.jpg" alt="A device in Kilo after a command was sent: a green Delivered message and a list of earlier commands"><figcaption><p>The result of the last command is at the top, earlier ones are in the list.</p></figcaption></figure>

[→ Executing Commands](../kilo-iot-server/devices/commands/executing-commands.md)

***

**Extra protection against someone taking over your organization**

Everything your company has in Kilo, such as devices, measurements and alarms, is kept together in one place called an organization. One person is its owner and can make a colleague the new owner. Until now, that needed only a few clicks, so somebody could have done it at the owner's unlocked computer. Now Kilo asks the owner to sign in again first.

The change can be made only in the settings: Kilo AI, the chat assistant inside Kilo, cannot do it for you.

Learn more: [Organization Settings](../kilo-iot-server/account/organization-settings.md)

***

**You can now delete your account or your organization yourself**

Until now, only some customers could do this. Now everyone can. Deleting your account removes you as a person: your sign-in and your profile. If you are the only person in your organization, the organization is deleted with it. Deleting an organization removes everything your company has in Kilo: devices, measurements, alarms and files. Only its owner can do that.

The deletion happens seven days later. Kilo shows you the exact date, and until then you can stop it. On that date the data is erased for good. If you deleted an organization, its paid plan ends too, and there are no further charges.

<figure><img src="../.gitbook/assets/delete-organization.jpg" alt="The Delete organization window in Kilo showing the deletion date and what will be erased"><figcaption><p>You see the exact date, and you can stop the deletion until then.</p></figcaption></figure>

[→ Deleting your account](../kilo-iot-server/settings/profile-settings.md)

***

**Smaller improvements**

* Ask Kilo AI, the chat assistant inside Kilo, about a sensor by the name you see on the screen, for example "Freezer temperature". Before, it sometimes could not find it.
* A rule, the instruction that decides when you get an alarm, can be limited to certain hours, for example weekdays from 8:00 to 20:00. If you asked Kilo AI to change something in such a rule, it could remove these hours by mistake. Now Kilo AI leaves such rules unchanged and asks you to edit them yourself.
* Kilo can show your building as a 3D model with the measurements inside it. In large buildings the numbers were too small to read. Now they are bigger.
* When you invite a colleague to Kilo, the form now shows every part of Kilo that person will have access to. It also warns you that a colleague who is allowed to manage access can give themselves and others access to everything.
* If a rule cannot be saved, Kilo now tells you why. Before, there was no message and your changes could get lost.
* Measurements from devices connected over MQTT, a common technical way to connect equipment, are no longer lost while we do technical work on our database.
* Kilo offers ready-made solutions: prepared screens with sample devices that you can add with a few clicks. The photos of these solutions are visible again.
* New customers: after you create an account, the "Sign in" button works. Before, some people saw an error.
* We improved the protection of sign-in and of your data. You do not need to do anything.

<figure><img src="../.gitbook/assets/kilo-ai-sensor-by-name.jpg" alt="Kilo AI answering a question about a sensor by its name, with the latest value and time"><figcaption><p>Ask about a sensor by its name and get the latest value.</p></figcaption></figure>

</details>

<details>

<summary>Scale Log. Release 3.12.0</summary>

<figure><img src="../.gitbook/assets/Kilo_Scale_Log_Release_3.12.0.jpg" alt="Kilo IoT Server 3.12.0 release banner"><figcaption></figcaption></figure>

Release 3.12.0 is about trust, and we are proud of this one. Security matters more today than ever, so we strengthened it across the entire platform. A full **Audit Trail** now shows who did what, and you decide when your data is deleted. And there is plenty to get excited about: **ready-made solutions** put working IoT one click away, **Kilo Hub** connects everything at your site, and your 3D buildings now move with your live data!

***

#### What's in This Release

* **Audit Trail** — The whole story, always on record. See who did what across your organization, with the value before and after. Entries are kept for 12 months, and nobody can edit or delete them.
* **Stronger security across the platform** — Your devices, your data and your buildings deserve serious protection. This is our most extensive security work to date, from sign-in and API keys to permissions and infrastructure.
* **Delete your account or organization yourself** — Your data, your decision. Schedule the deletion in a few clicks and take seven days to change your mind. Built around the GDPR right to erasure, and rolling out now.
* **Ready-made solutions: IoT without the learning curve** — Water leaks, smoke, parking, fill levels, occupancy: pick your problem, click install, and watch it work on sample data. When you are ready, buy the sensors and ask Kilo AI to swap them in.
* **Connect Claude, ChatGPT, Grok and Cursor** — Bring your favorite AI to your real devices. Grok and Cursor can now sign in to Kilo, ChatGPT gets its own address, and nothing connects without your permission.
* **Kilo Hub** — We are excited about this one! Turn a Raspberry Pi or a regular PC into the hub of your site, with cameras, Zigbee devices and a LoRaWAN gateway in one free app.
* **One catalog of device models** — No more hunting for decoders. Search for your sensor's brand and model, and the right settings come with it.
* **Gateways that just work over MQTT** — Point your industrial gateway at Kilo and watch every value it sends become its own reading.
* **3D buildings that move** — Your Digital Building Twin comes alive! Doors open and robots travel on screen as your sensor data changes.
* **Reliability and interface improvements** — The details you feel every day: Kilo AI knows today's date, search is smarter, invitation links work, and more.

***

**Audit Trail**

Who changed that alarm, and when? Now you know. Open **Records & Reports → Audit Trail** to see about 200 kinds of actions across devices, rules, alarms, members, billing and more. Each entry shows what changed, whether it came from a person, an API key or an AI agent, and whether it was refused. If you work in a regulated industry, this is the record your auditor asks for.

<figure><img src="../.gitbook/assets/audit-trail-v2.jpg" alt="The Audit Trail page with filters above a table of recorded actions showing time, actor, event, object, result and channel"><figcaption><p>The new Audit Trail. This is a demo organization.</p></figcaption></figure>

[→ Audit Trail](../kilo-iot-server/reports/audit-trail.md)

***

**Stronger security across the platform**

When software controls real buildings and machines, security comes first. We strengthened every layer of Kilo: sign-in, passwords, API keys, permissions, the separation between organizations, our infrastructure and the AI assistant. Most of it works quietly in the background. Here is what you will notice:

* Changing your password signs you out on every other device.
* Removing a member also cancels their API keys, including members you removed earlier.
* Kilo AI asks for your click before it deletes anything or stops a rule.

<figure><img src="../.gitbook/assets/ai-chat-confirm-action.jpg" alt="The Kilo AI chat showing a Delete Device confirmation card with Cancel and Confirm Action buttons"><figcaption><p>Kilo AI waits for your click before it deletes anything.</p></figcaption></figure>

[→ Trust and Security](../trust-security-compliance/README.md)

***

**Delete your account or organization yourself**

Your data belongs to you, and leaving should be as easy as joining. Delete an organization in **Settings → Organization settings**, or your account in **Profile settings**. You see the exact date and have seven days to cancel. Then your devices, readings, rules, alarms, files and AI chats are erased for good. We keep only what we need for legal and security reasons, such as billing records and the Audit Trail, and backups expire on their own schedule. Camera data in Lens follows in the next release.

<figure><img src="../.gitbook/assets/delete-organization.jpg" alt="The Delete organization window in Kilo showing the deletion date, what is erased, and the Schedule deletion and Cancel buttons"><figcaption><p>You see the exact date, and you can cancel until then.</p></figcaption></figure>

***

**Ready-made solutions: IoT without the learning curve**

Not sure what IoT can do for you? Start with your problem instead of a blank page. Kilo now opens on **Applications → Solutions**, where five solutions are waiting for you: **Leak Protection**, **Smoke Detection**, **Fill Level Monitoring**, **Parking Management** and **Occupancy Monitoring**.

Pick one, click install, and the devices, dashboard and widgets are set up for you. Smoke Detection brings its rules and alarm along too. Everything runs on sample data, so you see it working before you buy any hardware.

Like what you see? Buy the sensors and tell Kilo AI: "I got these devices, can you connect them to the application I installed?" It swaps the sample devices for your real ones, and your dashboard stays as it is. What used to take an integrator is now a click and a sentence! Before you install, Kilo also checks your plan and shows the smallest one that fits.

<figure><img src="../.gitbook/assets/kilo-solutions-live-catalog.jpg" alt="The Solutions page in Kilo with cards for Fill Level Monitoring, Leak Protection and Parking Management, each with a photo, a short description and a Preview button"><figcaption><p>Three of the five solutions, ready to preview and install.</p></figcaption></figure>

[→ Install a Solution](../kilo-iot-server/applications/installing-a-solution.md)

***

**Connect Claude, ChatGPT, Grok and Cursor**

Ask Claude which freezer is too warm, or let Grok check your fleet. When you connect an AI app, Kilo now shows you which app is asking and what it will be able to do, and you choose **Allow** or **Cancel**. ChatGPT connects at its own address, `https://mcp-auth.kiloiot.io/chatgpt/mcp`. All other apps keep using `https://mcp-auth.kiloiot.io/mcp`.

<figure><img src="../.gitbook/assets/kilo-mcp-consent-page.jpg" alt="The Kilo consent page Connect Claude to Kilo? listing what the app will be able to do, with the Cancel and Allow buttons"><figcaption><p>No AI app connects to Kilo until you click Allow.</p></figcaption></figure>

[→ MCP Server](../kilo-iot-server/api/mcp-server.md)

***

**Kilo Hub**

That spare Raspberry Pi in the drawer? It can now run your site! Kilo Hub reaches the devices that only talk inside your building, and sets up IP cameras, Zigbee and Thread devices, and a do-it-yourself LoRaWAN gateway for you. A Raspberry Pi covers everything. On a PC, what you can use depends on the system.

<figure><img src="../.gitbook/assets/kilo-hub-dashboard.jpg" alt="Kilo Hub dashboard showing this device, cameras recording, LoRaWAN, Zigbee and Thread status"><figcaption><p>The Kilo Hub dashboard shows everything running at your site.</p></figcaption></figure>

[→ Kilo Hub](../kilo-iot-server/kilo-hub/README.md)

***

**One catalog of device models**

Unbox it, find it, connect it. LoRaWAN sensors, vehicle trackers and MIOTY devices now share one searchable catalog. Pick the brand and model, and Kilo adds the decoder that turns the sensor's raw message into readings. Devices you already have keep their current decoder.

<figure><img src="../.gitbook/assets/add-device-catalog-model.jpg" alt="The Connection tab of a MIOTY device with Model from the catalog selected, Sentinum Febris TH picked, Blueprint Version 1.0 current and the Manufacturer documents panel"><figcaption><p>Brand and model come from one shared catalog.</p></figcaption></figure>

[→ LoRaWAN Devices](../kilo-iot-server/devices/lorawan-devices.md)

***

**Gateways that just work over MQTT**

One gateway, a whole factory floor of readings. Industrial gateways often pack the values of many machines into one message. Point yours at Cloud MQTT, and Kilo now separates every value for you, including lists, nested groups and subtopics. If you mapped gateway values before this release, check those mappings once, because some key names have changed.

<figure><img src="../.gitbook/assets/mqtt-gateway-keys.jpg" alt="The Connection tab of a Cloud MQTT device with the topic builder, the note that the device also receives messages from all its subtopics, and the How to configure a gateway link"><figcaption><p>A gateway can publish to subtopics of the device topic, and every value becomes its own key.</p></figcaption></figure>

[→ MQTT Edge Gateways](../kilo-iot-server/gateways/mqtt-edge-gateways/README.md)

***

**3D buildings that move**

This is the one you will want to show people. Link a door to a sensor, and it opens on screen when the real one does. Robots, carts and the new Robot Vacuum travel through your building as their position changes.

<figure><img src="../.gitbook/assets/dbt-opening-motion.jpg" alt="A furnished office in the Digital Building Twin with its doors open and a robot vacuum partway along its path, next to the binding editor with the new Motion section turned on"><figcaption><p>Doors open and machines move with your live data.</p></figcaption></figure>

[→ How to Bind Sensors to a Digital Building Twin](../kilo-iot-server/dashboards/adding-widgets/digital-building-twin/binding-sensors-and-colors.md)

***

**Reliability and interface improvements**

* Kilo AI knows today's date, so "yesterday" means yesterday.
* Kilo AI can read Digital Building Twin widgets, and tells you when a plan limit stops it.
* Alarms created through Kilo AI no longer send duplicates.
* A 3D pin shows "—" when its sensor has been silent for a day, instead of an old value.
* Device diagnostics explain why a reading was skipped.
* Deleting a tracker no longer times out, and deleting a LoRaWAN device no longer affects others of the same type.
* Search finds names even when the words are not side by side.
* Invitation and ownership links work when you sign in from them.
* Organizations in the EU can save billing details without a tax ID.
* A disabled **Add** button tells you when your plan limit is the reason.
* Long text in a Text widget scrolls, and links in it are clickable.

<figure><img src="../.gitbook/assets/ai-chat-yesterday-readings.jpg" alt="The Kilo AI chat answering a question about yesterday's readings from a device with a summary table dated 17 December"><figcaption><p>Ask about yesterday and Kilo AI knows which day you mean.</p></figcaption></figure>

</details>

<details>

<summary>Scale Log. Release 3.11.0</summary>

<figure><img src="../.gitbook/assets/Kilo_Scale_Log_Release_3.11.0.jpg" alt="Kilo IoT Server 3.11.0 release banner"><figcaption></figcaption></figure>

Release 3.11.0 is our biggest release yet, and we could not be more excited to put it in your hands. Months of work are shipping together. **Solutions** show you what the platform can do and arrive ready to run, with sample devices, dashboards, rules, and alarms already set up, so even a non-technical person can install one in a few clicks, see which devices to buy, and have the [AI chat](../kilo-iot-server/ai-assistant/README.md) connect them when they arrive. And the headline: **Lens** brings live video into the platform. Cameras from every site and brand now sit in the same workspace as your sensors, with recordings archived in your own Amazon S3, Google Cloud, or Walrus storage. Video and IoT in one place is only the start; we are heading toward connecting more and more video with your IoT devices. On top of that, Kilo is now listed in the Claude connectors directory. Now you can also run and control deployment by voice from your Tesla. MIOTY, external MQTT, and the Digital Building Twin all leveled up!

***

#### What's in This Release

* **Solutions: a ready-made setup for your use case, installed in a few clicks** — Not sure what you can automate? Open **Applications → Solutions** and install a setup we prepared, such as leak monitoring, camera security, asset tracking, or people counting. It arrives with sample devices, dashboards, rules, and alarms already working, and you can change all of it. Once installed it becomes your own application. It tells you which devices to buy; when they arrive, swap the sample devices for real ones, or ask the AI chat to do it. New solutions arrive with every release.
* **Lens: video feeds meet IoT** — This one is huge. We are bringing video into the platform. Bring RTSP and ONVIF cameras from different brands and sites into Kilo, build videowalls, draw motion zones that make any camera smart, and use camera motion in rules and alarms.
* **Cloud archive: keep recordings in your own storage** — Never lose a clip again. Store encrypted camera recordings in Amazon S3 or S3-compatible storage, Google Cloud Storage, or Walrus, then play, seek, and download them from Kilo.
* **Kilo is in the Claude connectors directory** — We are thrilled to announce it. Kilo is now listed in the Claude connectors directory. Add it to Claude with one click, sign in with your usual account, and put Claude to work on your real deployment. Every other MCP client still connects with the same address.
* **Run your deployment from your Tesla** — Your whole setup, by voice, from the driver's seat. Ask Grok where a truck last reported, what the office temperature is, or which building alarms are open. And it is not only information: you can control your setup by voice too. Say "Grok, turn off the light in the office," or run any configured command, hands-free, between site visits!
* **MIOTY devices and base stations in Kilo** — Attach and detach endpoints, test decoders, base station metrics and system information, confirmed downlinks, and validated forms.
* **MIOTY Service Center 2.0** — A landmark release for our MIOTY service center. The service center behind Kilo's MIOTY support becomes a major release: every stored key is encrypted, every call checks the caller's role, uplinks and downlinks follow the MIOTY BSSCI and SCACI specifications end to end, and the web interface updates live, on a cleaned-up codebase with more than fifty bug fixes, tested end to end with our developer kit.
* **External MQTT with encryption, version choice, and topic filters** — Encrypt the connection with TLS and still use a username and password, choose the MQTT version, read only the topics you need, and let the value come from the message body.
* **Digital Building Twin: move, duplicate, import, and clearer readings** — Work in 2D, import a DXF floor plan (beta), and see readings rounded to two decimals with the camera angle you saved.
* **Key Vault eye toggle** — Reveal a stored key for one row when you need to check it; keys stay hidden by default.
* **Reliability and interface improvements** — Edit existing metrics, pick from every device in a long list, see device status update by itself, read the rule debugger's error messages, and get clearer feedback in the command builder.

***

**Solutions: a ready-made setup for your use case, installed in a few clicks**

We are very excited about this one, because it makes the whole platform easier to use. Not sure what you can automate with Kilo, or where to even start? Open **Applications → Solutions** and you see what we have prepared for you: monitoring leaks in a building, security monitoring with video cameras, asset tracking, people counting in a store or a mall, and more.

Every one of these normally comes with a lot of setup: dashboards to configure, rules to set, alarms to define, devices to add. If you don't know what can be automated, that is intimidating. So we did it for you. Select **Preview**, then **Use this solution**, then **Install solution**, and the solution lands in your organization with sample devices (some screens call them emulator or virtual devices) that send realistic readings. A **Backfill 24h of history** switch fills the charts with a day of made-up readings, so they are not empty on first open.

<figure><img src="../.gitbook/assets/kilo-solutions-catalog.jpg" alt="The Solutions tab in Kilo with six solution cards: Fire &amp; Gas Safety, Smart Building, Cold Chain, Water &amp; Leak, Energy monitoring, and Asset tracking, each showing counts of virtual devices, rules, widgets, and alarms and a Preview button"><figcaption><p>The Solutions tab. Each card shows what an install creates. This is a demo organization.</p></figcaption></figure>

You see what the dashboards look like, how the rules are configured, and how the alarms work. Everything is already set up, and you can still change all of it to your liking. Because you start from something that works, you quickly learn how it all fits together and where everything is.

Then you think, "This is exactly what I need." The install screen lists the real devices the solution needs, so you know exactly what to buy. When they arrive, swap the sample devices for the real ones. You can do it yourself with a LoRaWAN, MIOTY, MQTT, or tracker connection, or ask the [AI chat](../kilo-iot-server/ai-assistant/README.md): "I got these devices, can you connect them to the application I installed?" If the real devices report the same readings as the sample ones, your dashboards, rules, and alarms keep working without changes.

<figure><img src="../.gitbook/assets/kilo-solutions-install.jpg" alt="The Install Building Monitoring screen listing virtual devices, rules, alarm rules, widgets, and the Backfill 24h switch"><figcaption><p>The install screen lists everything the solution will create before you commit.</p></figcaption></figure>

So what is the difference between a solution and an application? A **solution** is the ready-made template we prepared. An **application** is what you have in your organization after you install it, with its devices, dashboards, rules, and alarms together. You can also build an application from scratch, and an installed one is edited exactly like one you built. We are adding new solutions with every release, starting with the next. Installing counts against your plan's device, dashboard, and rule limits, and Kilo tells you plainly when a solution does not fit.

[→ What are applications and solutions in Kilo?](../kilo-iot-server/applications/what-are-solutions-and-applications.md)

[→ How do I install a solution?](../kilo-iot-server/applications/installing-a-solution.md)

[→ Is Kilo powerful and easy to use?](../kilo-iot-server/applications/why-kilo-is-powerful-and-easy.md)

***

**Lens: every camera in one workspace**

This is a huge one for us: **we are bringing video feeds into the platform and putting them together with IoT.** A company with offices in Berlin, London, and Washington often has a different camera brand in each, and a different phone app for each brand. Nobody sees all sites together, and nobody can manage who may see what from one place. Lens changes that.

**Lens** connects cameras to Kilo through a small program called **Twin** that runs next to each camera. It speaks RTSP and ONVIF, so you keep the cameras you already own instead of replacing them. In Kilo you can:

* **See sites together.** Build a **videowall** from any cameras and save it for a building, a site, or a shift.
* **Make any camera smart.** Draw a motion zone around an entrance and use its motion reading in a rule. Detection runs on the video, so an older camera works. This is where we are heading: instead of paying for expensive AI cameras, intelligence grows in the platform.
* **Combine video with sensors.** A camera becomes a platform device with motion and status readings, so a door sensor, a temperature probe, and the entrance camera can drive the same rule and appear on the same dashboard.
* **Control who sees what.** Give each person Edit, View, or No access to Cameras through organization permissions.

<figure><img src="../.gitbook/assets/kilo-lens-live-view.jpg" alt="Tapo and HiLook camera feeds together in Kilo Lens"><figcaption><p>Two camera brands in the same Kilo Lens workspace, shown in Preview mode.</p></figcaption></figure>

<figure><img src="../.gitbook/assets/kilo-lens-videowall-edit.jpg" alt="Editing a Kilo Lens videowall with camera tiles arranged on the grid"><figcaption><p>Arrange any cameras into a videowall.</p></figcaption></figure>

<figure><img src="../.gitbook/assets/kilo-lens-motion-zone.jpg" alt="A motion zone drawn over a camera view in Kilo Lens"><figcaption><p>Draw a motion zone and use it in rules and alarms.</p></figcaption></figure>

Video also gives automation context. A patrol robot can carry every sensor imaginable and still not know that a door on the far side of a campus just opened. When the door sensor, the camera, and the robot share one platform, each can react to what the others see. Lens is the visual layer of Kilo as an operating system for physical AI, and it is where we are going next: more video, connected to more IoT devices, in one platform. We can't wait to show you what comes next.

[→ Explore Lens](../kilo-iot-server/lens/README.md)

[→ Motion zones](../kilo-iot-server/lens/motion-zones.md)

***

**Cloud archive: keep recordings in your own storage**

Until now, Lens recordings lived on the machine running Twin. Now **Cloud archive** adds a second copy in storage you own. In Lens, open **Storage**, choose **Add storage connector**, and pick **Amazon S3** (or any S3-compatible storage), **Google Cloud Storage**, or **Walrus**. Then, for each camera, keep recording locally and upload a copy to the connector, with an optional cloud size cap that removes the oldest backups first.

Twin encrypts each recording before it leaves your site, and uploads go straight to your storage. You can play archived recordings in Kilo with seeking, download them, and remove them. Your storage keeps the recordings; the platform keeps the keys and previews and can read the archive, and rotating a key protects future recordings, not past ones. You pay your storage provider directly, and your retention rules apply.

<figure><img src="../.gitbook/assets/kilo-lens-storage-connector-s3.jpg" alt="The Add storage connector form for Amazon S3 with bucket, region, and key fields and a note about who holds the keys"><figcaption><p>Connector fields are write-only: Kilo never shows a secret again after you save it.</p></figcaption></figure>

Cloud archive requires Twin 1.1.0 or later. Google Cloud Storage support is newly released.

[→ Cloud archive](../kilo-iot-server/lens/cloud-archive.md)

[→ Storage connectors](../kilo-iot-server/lens/storage-connectors.md)

***

**Kilo is in the Claude connectors directory**

We are thrilled about this one: **Kilo is now listed in the Claude connectors directory**, so you can add Kilo to Claude without typing a URL. Open the **Kilo IoT Platform** listing in the Claude connectors directory, click **Connect to Claude**, sign in with your Kilo account, and ask, for example, which devices in your organization stopped reporting. The connector uses your own permissions, so Claude can do what you can do and nothing more. ChatGPT, Codex, Cursor, and other MCP clients keep working with the same endpoint.

<figure><img src="../.gitbook/assets/kilo-claude-directory-listing.jpg" alt="The Kilo IoT Platform listing in the Claude connectors directory, with the Connect to Claude button"><figcaption><p>Kilo IoT Platform in the Claude connectors directory.</p></figcaption></figure>

[→ Connect Kilo to Claude and other AI clients](../kilo-iot-server/api/mcp-server.md)

***

**Run your deployment from your Tesla**

Your whole IoT setup, one voice command away. Connect Grok to Kilo through MCP once, and the same conversation works in your car. Ask where a truck last reported, what the temperature is in the office, or whether any alarms are open at a building; with a saved command, Grok can also switch equipment off. For fleet, facilities, and operations teams, that means answers and actions between site visits, hands-free, without opening a laptop.

<figure><img src="../.gitbook/assets/tesla-grok-hands-free-hero.jpg" alt="Tesla interior with Grok open on the center touchscreen"><figcaption><p>Grok on a Tesla touchscreen, connected to Kilo from your phone or computer.</p></figcaption></figure>

[→ Use Kilo in your Tesla](../kilo-iot-server/ai-assistant/tesla-grok.md)

***

**MIOTY devices and base stations in Kilo**

MIOTY is now a first-class citizen in Kilo: endpoints and base stations are managed with validated forms. For an endpoint, the device page shows its attach state with **Attach** and **Detach** controls, a test decoder to check a payload, and a clear note about clearing an Application Key. For base stations, the card shows reported Performance Metrics and System Information, a read-only GPS location (or manual placement when there is no fix), and separate certificate downloads. Commands gain a **Delivery** step with a confirmed-downlink option.

<figure><img src="../.gitbook/assets/kilo-mioty-device-attach-status.jpg" alt="A MIOTY endpoint page in Kilo showing Attach status Attached with Attach and Detach controls"><figcaption><p>Attach and detach a MIOTY endpoint right from its device page.</p></figcaption></figure>

[→ MIOTY devices](../kilo-iot-server/devices/mioty-devices.md)

[→ MIOTY base station monitoring](../kilo-iot-server/gateways/mioty-base-stations/base-station-monitoring.md)

***

**MIOTY Service Center 2.0**

This is a landmark release for MIOTY. A MIOTY network needs a service center: the server that talks to your base stations, keeps the radio sessions, and hands every message to your applications. Kilo's is **KiloCenter**, and version 2.0 is the release that makes it ready for a team. The **Enterprise edition** is built into Kilo Cloud, so the endpoints you attach in Kilo run on this engine. The **Community edition** is free, open source and self-hosted, and it comes as is. When you need more, Kilo can install the Enterprise edition on your premises on request, or you can move to Kilo Cloud and add the rules engine, dashboards, visualization and alerting around the network.

<figure><img src="../.gitbook/assets/kc-dashboard.jpg" alt="The KiloCenter Network Overview dashboard with base station, end point and message counts, the control plane session, alerts and service center status"><figcaption><p>The Community edition's dashboard shows the whole network at a glance and updates live.</p></figcaption></figure>

What changes in 2.0:

* **Safer by default.** Every endpoint, session and TLS key is encrypted at rest under a master key you control. Every call checks the caller's role, so a Base Station Manager sees base stations and an Endpoint Manager sees endpoints, and endpoint keys are masked until someone with the right role reveals them. Each reveal is recorded in the Audit Log.
* **Live web interface.** Dashboards, lists and activity refresh within about a second of a message arriving. Each base station and endpoint has an activity table that shows every uplink with its radio metrics, payload and decoded values, and you can queue a downlink from an end point, then revoke it and follow it to delivery on the Traffic page.
* **Follows the specification.** Uplinks, downlinks, attach and detach follow BSSCI v1.0.0 and SCACI v1.0.0. One uplink that several base stations receive is delivered once, with every receiving station listed, and sessions survive a restart and resume.
* **Dependable downlinks.** A downlink can carry a deadline. When a base station still holds it at the deadline, KiloCenter asks the station to drop it and reports it expired only when the station confirms. A command's reference is accepted once, so your application can safely resend a command it is not sure arrived.
* **Logs you can trust.** The Logs page has an Events Log, an Errors Center that groups failures into Control Plane, Base Stations, End Points and Downlinks, and an Audit Log that administrators use to see who created a user, revealed a key or queued a downlink.
* **A cleaner, steadier codebase.** Dead code and unused settings are gone, large components are split into focused parts, and more than fifty bugs across uplinks, downlinks, sessions, certificates and the web interface are fixed. That makes 2.0 a big release, not only a feature release. We tested the result end to end with our MIOTY developer kit, from real uplinks and downlinks to every screen of the web interface.
* **More for integrators.** Uplink messages report `dlOpen`, `responseExp` and `dlAck`, downlink results carry the delivery details, and MQTT gains `event/downlink_queued`.

<figure><img src="../.gitbook/assets/kc-traffic-downlink-results.jpg" alt="The Downlink Results tab of the Traffic page listing sent downlinks with the time each one was acknowledged by its end point"><figcaption><p>Every downlink is followed to delivery, and the end point's acknowledgement is shown beside it.</p></figcaption></figure>

<figure><img src="../.gitbook/assets/kc-base-station-detail.jpg" alt="A base station detail page with performance metrics, availability, the certificate panel and the Ping action"><figcaption><p>Each base station shows its health, its certificate and a Ping action.</p></figcaption></figure>

Upgrading a self-hosted installation from 1.x needs a few manual steps, mainly setting the master key and converting stored keys with the `rekey` command. The migration guide walks through them.

**Breaking API changes.** The organization quota fields are removed, endpoint keys are masked on every read, every call checks the caller's role and answers `PERMISSION_DENIED` when the role does not cover it, and the web interface's WebSocket connection is replaced by gRPC-web server streams. The API changes page lists every difference.

[→ What's new in KiloCenter 2.0](../kilo-center/kilo-mioty-service-center/whats-new-in-2-0.md)

[→ What bugs were fixed in KiloCenter 2.0?](../kilo-center/kilo-mioty-service-center/whats-fixed-in-2-0.md)

[→ The KiloCenter web interface](../kilo-center/kilo-mioty-service-center/web-interface.md)

[→ Migrate key material to 2.0](../kilo-center/kilo-mioty-service-center/operations/key-material-migration.md)

[→ User roles and permissions](../kilo-center/kilo-mioty-service-center/security/users-and-roles.md)

[→ Audit Log and Errors Center](../kilo-center/kilo-mioty-service-center/operations/audit-log-and-errors-center.md)

[→ Configuration and API changes in 2.0](../kilo-center/kilo-mioty-service-center/operations/configuration-changes-in-2-0.md)

[→ API changes in 2.0](../kilo-center/kilo-mioty-service-center/integrations/api-changes-in-2-0.md)

***

**External MQTT with encryption, version choice, and topic filters**

The external MQTT connector now has a **Transport** section. Turn on **Encrypt the connection (TLS)** together with username and password, set the **Server name (SNI)**, choose the **MQTT version**, and list **Topics to read** instead of subscribing to a whole broker. A telemetry topic no longer needs `{{value}}`: if it is missing, Kilo reads the value from the message body, so devices that publish JSON payloads work without workarounds. A brief broker drop now recovers on its own.

<figure><img src="../.gitbook/assets/kilo-mqtt-external-form-tls.jpg" alt="The Add external MQTT connector form with the Transport section: TLS switch, CA Certificate, Server name, MQTT version, and Topics to read"><figcaption><p>The Transport section of the external MQTT connector.</p></figcaption></figure>

[→ External MQTT](../kilo-iot-server/connectors/mqtt/external-mqtt.md)

[→ Topics and device routing](../kilo-iot-server/connectors/mqtt/topics-and-device-routing.md)

***

**Digital Building Twin: move, duplicate, import, and clearer readings**

In the 2D blueprint, you can now **Move**, **Duplicate**, and **Delete** a selection, and a moved door or window re-attaches to the wall you choose. DXF floor-plan import (beta) warns you about drawings without dimensions. Pin labels show at most two decimals instead of long floating-point numbers, and the camera angle you save is the angle your dashboard opens with.

<figure><img src="../.gitbook/assets/kilo-dbt-dashboard.jpg" alt="A 3D office floor plan on a dashboard with live sensor labels on the rooms"><figcaption><p>A Digital Building Twin on a dashboard in a demo organization.</p></figcaption></figure>

[→ Digital Building Twin](../kilo-iot-server/dashboards/adding-widgets/digital-building-twin/README.md)

***

**Key Vault eye toggle**

Keys in the Key Vault are masked by default. Use the eye on a row to reveal one key when you need to check it, including in view-only access.

<figure><img src="../.gitbook/assets/kilo-key-vault.jpg" alt="The Key Vault list with masked keys and Show key, Edit, and Delete buttons on each row"><figcaption><p>Keys stay masked until you choose Show key on a row.</p></figcaption></figure>

[→ Key Vault](../kilo-iot-server/reports/key-vault.md)

***

**Reliability and interface improvements**

<figure><img src="../.gitbook/assets/kilo-devices-edit-metric.jpg" alt="The Edit Metric dialog with Data type, Type, Normalized key, and an optional Unit of measurement"><figcaption><p>Existing metrics can now be edited, and the unit is optional.</p></figcaption></figure>

* Existing metrics can be edited, and the unit is optional for every data type.
* Device pickers list every device in the organization, not only the first twenty.
* Device status refreshes by itself on the Devices page.
* The rule debugger shows the executor's error message when a step fails.
* The command builder blocks saving an incomplete expected-state row.
* Dashboard widgets scale their text and controls more smoothly as you resize them.
* Alarm inbox lists scroll more easily, and emulator badges no longer overlap widgets.
* Camera previews, live-view connection, and status reporting are more reliable.

[→ Explore Kilo IoT Server](https://docs.kiloiot.io/kilo-iot-server)

</details>

<details>

<summary>Scale Log. Release 3.9.0</summary>

<figure><img src="../.gitbook/assets/Kilo_Scale_Log_Release_3.9.0.jpg" alt="Kilo IoT Server 3.9.0 release banner"><figcaption></figcaption></figure>

Kilo rules automate how a deployment responds to device data. A **trigger** is a saved condition that starts a rule, and it now has two independent controls: it can evaluate one device or several selected devices, and it can act immediately or wait for the condition to remain true. Before 3.9.0, applying one response to 50 devices required 50 rules; now one trigger and rule can cover them while keeping every device's condition and countdown separate. This release also brings all metrics into one searchable page, adds invoice payments and exact values on bar charts, expands the AI assistant, and helps connected AI apps distinguish actions that read data from actions that change it. [kiloiot.io](https://kiloiot.io)

***

#### What's in This Release

* **One rule for up to 500 devices** — Previously, applying the same rule to 50 devices required 50 separate rules. Now one trigger can select those devices, evaluate each one separately, and start the shared rule for whichever device meets the condition.
* **Wait before a rule runs** — A trigger can require a condition to remain true for 10 seconds to 30 days before starting the rule. For example, a freezer-door rule can ignore a door opened briefly for loading but act when the door remains open for 10 minutes.
* **All metrics on one page** — A metric is a type of reading, such as temperature or battery level. Metrics that were spread across three tabs are now available in one searchable list at **Devices → Metrics**, where you can also add and edit them.
* **Pay by invoice instead of by card** — Enter your company details and, when required, your VAT number; then choose bank transfer and receive the invoice information by email. The new **Invoices** page shows which invoices are open or paid and provides the PDF download.
* **Show values on bar charts** — **Display value on bar** prints each value on its bar. **Show metrics below** adds the current readings beneath the chart.
* **Add MIOTY devices with the AI assistant** — The assistant can now use an existing MIOTY connection to help you select a device model, enter its identifiers, and create the device with a compatible blueprint when one is needed.
* **Use your own AI account** — Connect an OpenAI, Anthropic, OpenRouter, Ollama, or compatible account instead of using the monthly message allowance included with your Kilo plan. Ollama model names with version tags are now supported.
* **Connected AI apps can distinguish read and write actions** — Actions available to ChatGPT, Claude, Cursor, and other connected AI apps now identify whether they only read data or can change or delete something.
* **Reliability and interface improvements** — Device photos save correctly, the Audit Trail refreshes after permission changes, widget colors work again, log retention follows your plan, and the AI assistant reports completed actions more reliably.

***

**One rule for many devices**

A rule is a flowchart that tells Kilo how to respond to device data. It can evaluate readings, raise an alarm, calculate a value, or send a command to equipment such as a valve or relay. A trigger defines the condition that starts the rule.

Before 3.9.0, a rule could be triggered by only one device. If the same condition and response applied to 50 devices, you needed 50 separate rules. Updating the condition later meant editing every copy.

Now one trigger can select up to **500 devices**, and one rule applies to all of them. Adding another device means updating that trigger instead of creating another rule. The selection belongs to the trigger; it is not a reusable device group elsewhere in Kilo.

Most multi-device triggers are simple: every selected device supplies the same reading and is watched independently. Every watched device has its own trigger state and countdown, so one door remaining open does not affect any other door.

A selected device can also supply a shared reading instead of being watched. For example, 50 doors can each supply their own `door_open` reading while one building controller supplies `heating_on` for every door check. Before you save, **How this trigger will run** shows one row for each watched device and identifies any shared reading in the **Uses** column.

An alarm can also identify the device that triggered the rule. Add `vars.device_name` to the alarm's motivation message so the notification names the affected device.

<figure><img src="../.gitbook/assets/trigger-device-group.jpg" alt="The device picker and the How this trigger will run table, one row per watched device"><figcaption></figcaption></figure>

[→ One Trigger for Multiple Devices](../kilo-iot-server/rules-engine/triggers/multiple-devices.md)

***

**Make a rule wait before it runs**

Before 3.9.0, a rule ran as soon as a device reading crossed the limit you set. An immediate response is useful for urgent conditions such as a water leak, but a brief temperature spike or an open door does not always require action.

A trigger can now require the condition to remain true before the rule starts. Choose **Only if it lasts**, then set a duration in seconds, minutes, hours, or days. New triggers start at 10 minutes; you can set any duration from 10 seconds to 30 days.

For example:

* Ignore a freezer door opened briefly for loading, but run the rule if it remains open for 20 minutes.
* In an apartment-complex garage, ignore a resident's short visit but raise a security alarm if motion continues for 10 minutes during the overnight rule schedule.
* Ignore a normal one-minute pump cycle, but act if the pump continues running for two hours.
* Ignore a short temperature increase, but raise an alarm if a room remains above 25 °C all afternoon.

Two additional behaviors control how the timer works:

* **A gap between device reports does not reset the countdown.** A device that reports every 15 minutes will not cancel a 20-minute wait simply because no new reading arrived between reports.
* **Clearing the trigger can have its own condition and delay.** Under **Clear behavior**, define when the trigger returns to normal and how long that clear condition must last. This prevents one normal reading from clearing a condition too early.

<figure><img src="../.gitbook/assets/trigger-time-window.jpg" alt="The Create trigger dialog with a temperature condition and Only if it lasts set to 10 minutes"><figcaption></figcaption></figure>

[→ Trigger Timing](../kilo-iot-server/rules-engine/triggers/trigger-timing.md)

***

**All metrics on one page**

A metric defines a type of device reading, such as temperature, humidity, battery level, or whether a door is open. The definition tells Kilo the metric's name, unit, and data type so readings from different device manufacturers can be used consistently in dashboards and rules.

Before 3.9.0, metric definitions were divided across three tabs. They are now managed in one list at **Devices → Metrics**. From this page, you can:

* search by name;
* filter by unit, type, or data type;
* select several filter values at once;
* sort by newest or oldest;
* add or edit a metric in the same dialog.

Metrics belong to the entire organization. Editing one changes it for every device that uses it, so Kilo now warns you about the wider effect and asks for confirmation before saving.

<figure><img src="../.gitbook/assets/device-metrics.jpg" alt="The Devices Metrics catalog with search, unit, type and data type filters and a sort control"><figcaption></figcaption></figure>

[→ Metrics](../kilo-iot-server/devices/metric-templates.md)

***

**Pay by invoice instead of by card**

Before 3.9.0, Kilo subscriptions could only be paid by card. Organizations that require a company invoice and bank transfer had no alternative payment method.

You can now enter your legal name, registered address, billing email, and VAT number under Organization settings, then select **Pay by invoice (bank transfer)** when choosing a plan. EU VAT numbers are checked through the VIES register, and the form shows whether verification is pending or complete.

When you pay by invoice:

* the invoice information and hosted invoice link are sent to your billing email;
* the invoice includes a payment page with bank details assigned to your organization so the payment can be matched automatically;
* the **Invoices** page shows open and paid invoices;
* upgrades invoice the difference for the remaining period, while downgrade credits are applied to the next invoice;
* your deployment continues running while a plan change is processed.

Card payments continue to work as before.

<figure><img src="../.gitbook/assets/billing-details.jpg" alt="The Billing details section of Organization settings, with legal name, billing email, company address and tax ID"><figcaption></figcaption></figure>

[→ Billing and Invoices](../kilo-iot-server/settings/billing-and-invoices.md)

***

**Show values on bar charts**

A chart widget displays device readings on a dashboard. Before 3.9.0, values on a bar chart had to be estimated from the chart's scale.

Turn on **Display value on bar** to print the value directly on each bar. This option is available only for bar charts.

Turn on **Show metrics below** to add a row beneath the chart with each metric and its current reading. This can make compact dashboard widgets easier to read.

<figure><img src="../.gitbook/assets/chart-widget.jpg" alt="A Kilo Bar chart with exact values printed on the bars and the current metric shown below"><figcaption></figcaption></figure>

[→ Bar Chart](../kilo-iot-server/dashboards/adding-widgets/chart-widget/bar-chart.md)

***

**Add MIOTY devices with the AI assistant**

MIOTY is a radio protocol designed for large sites and environments with substantial radio interference. To register an endpoint, Kilo needs an existing MIOTY connection, the endpoint's EUI, network session key, short address, and device model. Some endpoints also use an Application Key. A compatible blueprint is optional and converts the raw payload into named readings that Kilo can use.

Before 3.9.0, the AI assistant could create a MIOTY connection, but you still had to register the device manually.

The assistant can now complete the device setup with you. It will:

1. help you select the manufacturer, model, and an available blueprint version when a decoder is needed;
2. collect and validate the EUI, network session key, and short address as you enter them;
3. create the device and attach the selected blueprint, if any.

The assistant asks for identifiers that must come from your hardware or vendor documentation; it does not generate them.

<figure><img src="../.gitbook/assets/device-mioty-connection.jpg" alt="The MIOTY device form, showing the End Point EUI, short address and network key that the assistant now collects and enters for you"><figcaption></figcaption></figure>

[→ Building with AI](../kilo-iot-server/ai-assistant/building-with-ai.md)

***

**Use your own AI account**

Each Kilo plan includes a monthly allowance of AI assistant messages. You can instead connect an account from OpenAI, Anthropic, OpenRouter, Ollama, or a custom OpenAI-compatible provider. Messages sent through that connection do not use the allowance included with your Kilo plan.

Open **Connect your AI** from the AI Assistant’s top bar and enter the provider, endpoint, API key, and model name.

Before 3.9.0, Kilo rejected Ollama model names that included a version after a colon, such as `gpt-oss:120b`. The suggested Ollama models were also unavailable to free accounts. Versioned model names are now accepted, and the suggestions have been updated to models that work with a free Ollama account.

Connection errors now distinguish between:

* an API key the provider does not recognize;
* a valid account that does not include access to the selected model;
* a model name the provider does not offer.

After you connect, the panel continues to show the endpoint, hidden key, and model name so you can confirm which configuration is in use.

<figure><img src="../.gitbook/assets/ai-connect-your-model.jpg" alt="The Connect your AI panel — provider, base URL, API key, and model ID"><figcaption></figcaption></figure>

[→ Managing Chats and AI Access](../kilo-iot-server/ai-assistant/managing-chats-and-ai-access.md)

***

**Connected AI apps can distinguish read and write actions**

Kilo can connect to AI apps such as ChatGPT, Claude, and Cursor. These apps can answer questions about your devices and, with permission, perform actions such as sending commands to hardware.

Before 3.9.0, the available actions did not have clear titles or identify whether they only read data or changed something. The AI app could not reliably distinguish an action such as listing devices from one that deletes a device.

Each action now identifies whether it reads data, changes or deletes something, or reaches outside your organization. Compatible AI apps can use this information to answer read-only questions directly and request confirmation before performing a change. No additional Kilo configuration is required.

The published action list is generated from the same definitions used by the server. Actions that were listed but not implemented have been removed.

<figure><img src="../.gitbook/assets/mcp-claude-session.jpg" alt="A Claude session connected to Kilo, calling a tool and asking permission before continuing"><figcaption></figcaption></figure>

[→ MCP Server](../kilo-iot-server/api/mcp-server.md)

***

**Reliability and interface improvements**

The AI assistant now reports the outcome of an action more accurately:

* It confirms a reporting-interval change only when the device accepts it.
* Retrying device registration no longer replaces the name you chose.
* Device registration no longer adds an unrequested temperature mapping.
* MIOTY connections no longer show an API key field they do not use.
* The assistant correctly explains that Kilo can run device commands. When an action must be completed in the web interface, it directs you to the correct screen.
* A successful device registration no longer displays a contradictory failure message.
* Confirmation messages display line breaks correctly.
* Replies no longer repeat the same answer in both text and a widget.
* Replies that arrive all at once appear immediately without requiring a page reload.
* Device limits are enforced consistently whether a device is added through the assistant or through a form.

Additional improvements in this release include:

* Device photos save correctly.
* The Audit Trail refreshes after permission changes, so new entries appear without reloading the page.
* MIOTY devices clearly show that they use their own copy of a blueprint; editing one device's copy no longer appears to affect other devices.
* Last Data widget values change color according to their conditions again.
* Device diagnostics use the correct Kilo terminology.
* The assistant can retrieve longer periods of device history.
* Devices that report once a day are no longer marked offline after only a few hours, and the warning identifies its units.
* Device-log retention follows the limit included with your plan.
* The support form lets you select a bug report, feature request, or integration request.
* Emulated devices timestamp their first reading correctly and display properly on mobile screens.
* The trigger dialog fits on mobile screens, and the AI Assistant icon is easier to see.
* Empty states are consistent across connectors, devices, rules, rule artifacts, and MIOTY base stations. Device and gateway empty states also link to the shop when no hardware has been added.
* The Overview page, navigation spacing, Download the app card, Invoices navigation, and Rules Engine screens have been polished, and obsolete front-end code has been removed.

<figure><img src="../.gitbook/assets/Kilo_Scale_Log_Release_3.9.0.jpg" alt="Kilo IoT Server 3.9.0"><figcaption></figcaption></figure>

</details>

<details>

<summary>Scale Log. Release 3.8.0</summary>

<figure><img src="../.gitbook/assets/Kilo_Scale_Log_Release_3.8.0.jpg" alt="Kilo IoT Server 3.8.0 release banner"><figcaption></figcaption></figure>

Three big ones in 3.8.0. **First, you no longer need hardware to start** — the **Emulator** builds an entire site with no devices at all, dashboards and rules and escalating alarms included, then hands those same devices over to real sensors the day they arrive. **Second, the AI assistant now operates your equipment**: it lists the commands on a device, runs one after you confirm, and checks that it landed. **And third — the one we are most excited about — connect ChatGPT or Claude over MCP and they control your devices too.** Your own AI client can switch relays and change setpoints on real hardware, inside your own permissions, with every dispatch recorded. Alongside all of it, the platform now tells you what shipped in a **What's New** panel, and MIOTY reaches a wider set of base stations with **BSSCI 1.1**. [kiloiot.io](https://kiloiot.io)

***

#### What's in This Release

* **Emulator connector** — Build and test a deployment before any hardware exists: devices that generate their own telemetry from real device presets, with manual values and send-once, then swap to a real connector on go-live day.
* **Your AI now runs the equipment** — Ask the assistant what a device can do, tell it to do one, and it executes the command and confirms delivery. The platform stopped being something you only ask questions about.
* **Control your devices from ChatGPT or Claude** — Connect any MCP client — ChatGPT, Claude, Cursor, Codex — and it can run commands on your hardware the same way, inside your own permissions. An LLM with hands on real infrastructure.
* **AI drives the emulator** — Provision an emulated device, change its configuration, send a reading, and swap it to real hardware, all in conversation.
* **What's New in the product** — A panel that tells you what shipped, generated from this changelog so it can never drift from the documentation.
* **MIOTY BSSCI 1.1** — Protocol version negotiation brings newer base stations onto the same service center, and station identifiers are accepted across the full unsigned 64-bit EUI range.
* **Audit Trail repaired** — The broken components on the Audit Trail page are fixed.
* **Fixes and polish** — Subscription plan period, a CORS fix, MIOTY reliability, dashboard widget placement, and interface fixes across devices and thresholds.

***

**The Emulator — a deployment you can build before the sensors land**

Sensor lead times are measured in weeks. Until now the configuration work waited for them: you could not see a dashboard update, watch a rule fire, or test whether an escalation chain actually reaches somebody, because there was nothing sending data. The Emulator removes that dependency entirely. Add the connector — it has no settings, nothing to configure — create a device on it, and that device starts producing telemetry on the interval you choose.

The readings come from **a built-in list of real device presets**. Choose the model you have on order and the emulated device reports exactly what that sensor reports — the right metric names, the right data types — so the dashboards and rules you build now line up with the hardware when it arrives. Or define the keys by hand if your device isn't in the list. On the device's Emulator tab you can pin a value so the device holds it — a freezer parked at −18 °C while you watch an alarm escalate — or **send once** to trip a threshold on demand. Turn on **Support commands** and the device behaves like controllable hardware, so you can rehearse a closed loop before the equipment exists.

Then the part that makes it more than a demo. When the hardware arrives, change the device's connector from Emulator to the real one. **Everything you built stays** — the dashboards, the rules, the thresholds, the escalation chains. You are replacing the source of the data, not rebuilding the deployment. The swap works in both directions, so you can also move a real device onto the emulator to reproduce a problem and then move it back.

<figure><img src="../.gitbook/assets/emulator-device-metrics.jpg" alt="An emulated device built from a device preset, with its readings and data types filled in"><figcaption></figcaption></figure>

[→ Emulator Connector](../kilo-iot-server/connectors/emulator-connector.md)

***

**AI runs device commands**

This is the big one. Everyone has seen the demo where a lamp is wired to a language model and switched on — a good trick, and not a system. There is no device model behind it, no permissions, no typed parameters, no delivery status, no record of what happened. Ask a model to do that across a building, a plant or a fleet and it has to improvise radio protocols, payloads and access policy on every single call. That is why those demos never leave the desk.

3.8.0 puts a real IoT server behind the model — and opens it to the AI client you already use. The built-in assistant can **list the commands configured on a device, execute one, and check the execution status**. So can **ChatGPT**. So can **Claude**. So can Cursor, Codex, or anything else that speaks MCP, through `device_command_list`, `device_command_execute` and `device_command_status`. Change a reporting interval, switch a relay, adjust a controller — from the window you already have open, against real hardware.

What makes that safe is what it refuses to do. It executes **commands that already exist** on the device — named actions with typed parameters that someone who knows the equipment defined deliberately — rather than composing a raw downlink. Every execution goes behind an explicit confirmation, because the effect is physical. Delivery is asynchronous, so it reports the status afterwards instead of assuming success. And every dispatch lands in command execution history like any other.

<figure><img src="../.gitbook/assets/ai-chat-device-commands.jpg" alt="The Kilo assistant listing what it can do with device commands and its confirmation rule"><figcaption></figcaption></figure>

[→ Physical AI Platform](../kilo-iot-server/physical-ai.md) · [→ Building with AI](../kilo-iot-server/ai-assistant/building-with-ai.md)

***

**Control your devices from ChatGPT or Claude**

It is not only the assistant inside Kilo. Connect the AI client your team already works in — **ChatGPT**, **Claude**, Cursor, Codex, anything that speaks MCP — sign in with your usual Kilo account, and it gets the same device control through `device_command_list`, `device_command_execute` and `device_command_status`.

The guarantees travel with it: existing command definitions only, a confirmation before anything physical happens, the delivery status reported afterwards, and every dispatch in command execution history. What changes is where you are standing when you ask.

<figure><img src="../.gitbook/assets/Kilo_Scale_Log_Release_3.8.0.jpg" alt="Kilo IoT Server 3.8.0 — device control from any MCP client"><figcaption></figcaption></figure>

[→ MCP Server](../kilo-iot-server/api/mcp-server.md)

***

**AI drives the emulator**

The assistant also learned the Emulator. It can list the available device presets, provision an emulated device, read and update its configuration and interval, send a one-off reading to exercise a rule, and take the device live onto a real LoRaWAN connection when the hardware lands. Standing up a test deployment is now a conversation rather than an afternoon.

<figure><img src="../.gitbook/assets/emulator-manual-value.jpg" alt="Sending a one-off reading from an emulated device's Emulator tab"><figcaption></figcaption></figure>

[→ Emulated Devices](../kilo-iot-server/devices/emulated-devices.md)

***

**What's New, inside the product**

Releases are no use if nobody notices them. The platform now shows a **What's New** panel that walks through what shipped, so a change reaches the people using the product rather than sitting in a changelog they never open.

It is generated from this page. The changelog is the source, a pipeline turns it into the release feed the product reads, and the panel shows the same words you are reading now — so the product and the documentation cannot drift apart.

<figure><img src="../.gitbook/assets/whats-new-panel.jpg" alt="The What's New panel in the product, showing the 3.8.0 releases with a screenshot, description and a Learn more link"><figcaption></figcaption></figure>

***

**MIOTY reaches more base stations**

MIOTY arrived in 3.7.0. This release is the first hardening pass on real deployments. The service center now negotiates the **BSSCI protocol version** as each station connects and supports **BSSCI 1.1** alongside earlier revisions, so a newer station and an older one can serve the same site and a firmware upgrade does not cost you the connection. Station identifiers are accepted across the **full unsigned 64-bit EUI range**, including high values that some platforms reject outright.

Underneath, session resume, certificate issuance and downlink dispatch were tightened, and duplicate-station and page errors were fixed along with the ability to unbind a physical MIOTY endpoint from its digital device.

<figure><img src="../.gitbook/assets/mioty-base-stations-list.jpg" alt="The Mioty Base Stations tab showing a registered station with its EUI, status and BSSCI address"><figcaption></figcaption></figure>

[→ MIOTY Base Stations](../kilo-iot-server/gateways/mioty-base-stations/README.md)

***

**Audit Trail repaired**

The Audit Trail page had broken components. It is fixed: the actor filter, the event-type filter and the date range all work again, so you can narrow an organization's access history to the person, the kind of change, and the window you care about.

<figure><img src="../.gitbook/assets/audit-trail.jpg" alt="The repaired Audit Trail page with its actor, event type and date range filters"><figcaption></figcaption></figure>

[→ Audit Trail](../kilo-iot-server/reports/audit-trail.md)

***

**Fixes and polish**

Subscription now reports the current plan period correctly, and a CORS error affecting the interface is resolved. Adding a widget no longer disturbs the placement of the widgets already on a dashboard. Long MQTT topics no longer overflow their container on mobile, the threshold **Label** field is wide enough to read what you typed, the device mapping tooltip says what it means, and the allowed range for a MIOTY **Short Address** is described consistently. Type validation and a set of access-control hardening fixes round out the release.

<figure><img src="../.gitbook/assets/Kilo_Scale_Log_Release_3.8.0.jpg" alt="Kilo IoT Server 3.8.0"><figcaption></figcaption></figure>

</details>

<details>

<summary>Scale Log. Release 3.7.0</summary>

<figure><img src="../.gitbook/assets/Kilo_Scale_Log_Release_3.7.0.jpg" alt="Kilo IoT Server 3.7.0 release banner"><figcaption></figcaption></figure>

3.7.0 widens what the Kilo IoT Platform reaches and tightens what it tells you. **MIOTY** arrives as a first-class protocol — base stations, endpoints, and payload blueprints — so the massive-scale, interference-hard deployments that LoRaWAN was never shaped for now run on the same platform, the same dashboards, the same rules. Dashboards learn to leave the building: a **share link** turns any dashboard into a password-protected address you can hand to a customer or pin to a wall tablet, with **View** or **Control** access and a one-click revoke. **Device diagnostics** replaces the worst moment in any deployment — *it's installed, and nothing is happening* — with a plain answer and the next step. **Key Vault** gets device credentials out of spreadsheets. And an **MCP server** lets your own AI client sign in and work your deployment directly. [kiloiot.io](https://kiloiot.io)

***

#### What's in This Release

* **MIOTY support** — A new connector, a Mioty Base Stations category under Gateways, MIOTY endpoint fields, and a full blueprint system for decoding payloads — with per-device snapshots so a catalog edit never disturbs a device already in production.
* **Share dashboard** — Publish a dashboard as a password-protected link with **View** or **Control** access. Regenerate or revoke it at any time; open it full screen on a tablet or a wall display.
* **Device diagnostics** — A device's Connection tab now reports its reception status, the pipeline each message travels, and an event feed with a status legend — and tells you what to check when something is wrong.
* **Key Vault** — An encrypted, access-controlled store for device EUI and key pairs, under the new **Records & Reports** group, with **Add to Vault** right on the device form.
* **MCP server** — Connect the AI client you already use — Claude Code, Claude Desktop, ChatGPT, Codex, Cursor — to your organization with your own account sign-in, and put it to work on your real deployment.
* **Scan a QR code** — Read a DevEUI or AppKey with a laptop or phone camera instead of typing 16 or 32 hex characters.
* **Duplicate and move widgets** — Repeat a configured widget across identical sensors, or move one to another dashboard.
* **Fixes and polish** — Layout, mobile, and navigation fixes across dashboards, gateways, devices, and the audit trail.

***

**MIOTY — a second protocol for the deployments LoRaWAN can't carry**

MIOTY ([ETSI TS 103 357](https://mioty-alliance.com)) is the newer of the two LPWAN technologies, developed at the Fraunhofer Institute and built for the environments that break the first generation: factory floors thick with interference, tens of thousands of endpoints under one receiver, sensors on machinery that never stops moving. It encodes each message, splits it into two dozen bursts of about 15 milliseconds, and scatters them across frequency and time — so the base station rebuilds the whole telegram **even when half of its bursts are destroyed**. An interferer has to take out more than 50% of a single transmission, across both time and frequency, to cost you one reading. That is why one base station carries up to 110,000 endpoints and 3.5 million messages a day. In 3.7.0 it becomes a native part of the platform rather than a parallel system.

Create a **Mioty connector** and a **Mioty Base Stations** tab appears alongside your LoRaWAN gateways. Register a base station with its BS EUI, download its certificate bundle, copy the BSSCI address, and it connects over a certificate-secured link — no packet forwarder in between. Endpoints get their own form: End Point EUI, short address, network session key, and the MIOTY radio options that matter.

**There is no MIOTY infrastructure to run.** The Enterprise edition of our service center is built into Kilo Cloud, so the connector is the whole setup. That distinction is the point of the release: a MIOTY network server moves messages and manages base stations — useful, and not the same as being able to *do* anything with a reading. Here the endpoints arrive on a full platform, so the rules engine, alarms with escalation, dashboards, the Digital Building Twin, and the audit trail all apply to MIOTY data exactly as they do to everything else, and one rule can reason across a MIOTY endpoint and a LoRaWAN sensor together. If you would rather operate the network yourself, the Community edition — Kilo Center — remains open source and self-hosted.

Payload decoding is where the design earns its keep. A **blueprint** is a decoder spec bound to a device type, organized as manufacturer → model → version and split into a **System** catalog everyone can use and a **Custom** catalog that is yours. Choose one for a device and the platform takes a *snapshot* of it onto that device. Edit or delete the catalog template afterwards and nothing already in the field changes — those devices keep running on their own copy until you deliberately move them to a new version. Two devices of the same model can run different blueprints. Author a new one from pasted JSON and test the decoder against a sample payload before you save it.

[→ What is MIOTY?](../kilo-iot-server/connectors/mioty-connector/what-is-mioty.md) · [→ Mioty Connector](../kilo-iot-server/connectors/mioty-connector/README.md) · [→ Mioty Base Stations](../kilo-iot-server/gateways/mioty-base-stations/README.md) · [→ Mioty Blueprints](../kilo-iot-server/devices/mioty-blueprints.md)

***

**Share dashboard — a link, a password, and an off switch**

A dashboard used to stop at the edge of your organization. Now it doesn't. Open a dashboard's actions menu, choose **Share dashboard**, set a password, and generate a link that opens the dashboard full screen for anyone you send it to — no account needed. Choose **View** for a customer, an auditor, or a client who should see and nothing more; choose **Control** for the tablet mounted by the line where an operator needs to actually work the devices. Change the password when the audience changes, regenerate the link to invalidate the old one, or revoke it outright the moment a contract ends — the link stops working immediately.

[→ Sharing Dashboards](../kilo-iot-server/dashboards/sharing-dashboards.md)

***

**Device diagnostics — an answer instead of a silence**

Commissioning fails quietly. The device is mounted, the connector is configured, and nothing arrives — with nothing to inspect but a blank chart. The Connection tab now opens with a **reception status** that says which of the real situations you're in: *Receiving & storing*, *Sending data — set up mapping to keep it*, *Data arrives but nothing is stored*, *Reached network — waiting for data*, or *Hasn't reported — device looks offline*. Underneath, a **pipeline** view shows how far each message gets, and an **event feed** lists them stage by stage with a legend that says plainly what Routed, Mapped, Stored, OK, Skipped, and Error each mean — including that Skipped is often not an error at all. Every unhealthy state comes with a **what to check** list and, where the fix is in the platform, a button that takes you to it. Connectors get their own diagnostics with source health, incoming messages, and activity.

Those states are a lifecycle, and the docs now say so — including the step that catches everyone out. An LPWAN device belongs to one network at a time, so a unit returned from another site, bought used, or run on a different platform is still joined *there*. Registering it here changes nothing: it sits on *Waiting for first data* forever while every setting you can check is correct. It has to be reset before it will send a fresh join request. That answer was previously nowhere in the documentation, and it is the difference between a five-minute fix and a site visit.

[→ Device Diagnostics](../kilo-iot-server/devices/device-diagnostics.md)

***

**Key Vault — device keys where they belong**

A DevEUI and an AppKey are printed on a sticker, entered once at commissioning, and then live in a spreadsheet, a chat thread, or an installer's notebook. Four years later a device needs replacing and nobody can find them. Whether you can read the key back out of the hardware at that point is a lottery — some manufacturers will give it up over a wired connection, plenty won't, and none of it is a job you want on a unit that is already six meters up an aisle.

**Key Vault** is the encrypted notebook that makes the question moot: a store for those pairs, scoped to your organization, governed by its own page permission, sitting in the new **Records & Reports** group beside the Audit Trail. Save a pair as you configure a device with **Add to Vault**, or enter it directly; search by any fragment of an EUI or a key. LoRaWAN DevEUI and AppKey, MIOTY EP EUI and Network Key, in one place, encrypted, with access you control.

[→ Key Vault](../kilo-iot-server/reports/key-vault.md)

***

**MCP server — bring your own AI client**

3.6.0 put an AI integrator inside the platform. 3.7.0 opens the same deployment to the AI client you already use. Point Claude Code, Claude Desktop, ChatGPT, Codex, Cursor — anything that speaks MCP — at your organization's endpoint, sign in through the browser with your usual Kilo account, and your client can list devices, provision hardware, query telemetry, inspect rules and alarms, pull logs, and manage your team, all with exactly the permissions your account already carries. No key to copy, no token to paste. The default endpoint follows whichever organization you have selected; a path with an explicit organization ID pins it to one, and refuses anything you're not a member of. Because this is the open standard rather than a one-off integration, clients that adopt MCP later work without us shipping anything.

[→ MCP Server](../kilo-iot-server/api/mcp-server.md) · [→ IoT AI Assistant](../kilo-iot-server/ai-assistant/README.md)

***

**Smaller things that save real minutes**

Registering a device no longer means transcribing a 32-character AppKey off a label: **Scan QR code** reads it with your laptop or phone camera. Configured widgets can be **duplicated** — one setup, repeated across a row of identical sensors — or **moved to another dashboard** when they outgrow where they started. And a device's location can now be edited or removed, not just set once.

[→ Registering Devices](../kilo-iot-server/devices/registering-devices.md) · [→ Adding Widgets](../kilo-iot-server/dashboards/adding-widgets.md)

***

**Fixes and polish**

This release also clears a set of layout and navigation issues: dashboards now adjust correctly to large monitors instead of breaking their layout, the gateway photo form matches the rest of the platform, the Audit Trail date-range control sits where it belongs, the add-device flow works properly on a phone, and the Terms of Use and Privacy Policy links resolve again.

</details>

<details>

<summary>Scale Log. Release 3.6.0</summary>

<figure><img src="../.gitbook/assets/Kilo_Scale_Log_Release_3.6.0.jpg" alt="Kilo IoT Server 3.6.0 release banner"><figcaption></figcaption></figure>

3.6.0 is the release where the Kilo IoT Server becomes **AI-first**. The built-in assistant — **AIoT**, Artificial Intelligence of Things wired into the core of the platform — stops being a question box and starts working like an experienced IoT integrator by your side: ask in plain language and it provisions devices, writes the CEL, builds and deploys rules, and stands up alarms, all under your confirmation. And the Rules Engine grows hands of its own — a new **Execute Command** node lets a rule act on a device the instant a condition is met, so a leak no longer just raises an alarm, it can shut the water off. New public command APIs round out a release that makes the platform both smarter and more capable. [kiloiot.io](https://kiloiot.io)

***

#### What's in This Release

* **AIoT — an AI integrator built into the platform** — Grounded in your live deployment, the assistant does the setup with you: provisioning devices, writing and deploying rules, and building alarms with escalation, with device-data analysis alongside those tasks — confirming before any consequential change and verifying its own results.
* **Commands in the Rules Engine** — A new **Execute Command** node turns automation two-way: a rule can send a command straight to a device when conditions are met. Sense, decide, act — end to end, with no one in the loop.
* **Public command APIs** — The device-command endpoints are now part of the public REST API, with new `Commands` read and write scopes for API keys.
* **iFrame dashboard widget** — Embed an external web page — a BI report, a weather map, live traffic — directly onto a dashboard, beside your device data.
* **Clearer device logs** — Logs are now grouped by the minute, and a status indicator in the device header shows live connection and logging activity at a glance.
* **Portuguese interface** — The platform interface is now available in Portuguese.
* **Fixes and polish** — A round of stability and sign-in fixes across organizations, alarms, and API keys.

***

**AIoT — your platform, run like an integrator**

<figure><img src="../.gitbook/assets/ai-chat-home.jpg" alt="The Kilo AIoT assistant ready to provision devices, deploy rules, and set up alarms"><figcaption></figcaption></figure>

The AI Assistant puts an experienced integrator by your side. Protocols, device compatibility, and configuration have long made IoT projects demanding. With 3.6.0, you can describe the result you need and have the assistant carry out device, automation, and alarm setup with you. Open it using **AI Chat** in the sidebar and brief it like a colleague.

Describe an automation and it designs the rule, writes its [CEL expressions](../kilo-iot-server/rules-engine/cel-reference.md), builds it, and deploys it. Ask it to onboard a device or configure an alarm, then refine the result in the same conversation. You can also ask it to simulate readings and inspect the results. Actions such as deleting a device require **Confirm Action**. Once the setup is running, questions about device readings help you investigate and improve it.

The assistant runs on [SyntheticBrew](https://syntheticbrew.ai/), our own AI agent runtime, which connects the conversation to platform operations and action confirmations.

[→ IoT AI Assistant](../kilo-iot-server/ai-assistant/README.md)

***

**Commands in the Rules Engine — automation that acts**

Until now the Rules Engine could watch and warn; now it can act. The new **Execute Command** node sends a command straight to a device the moment a rule's conditions are met — closing the loop the platform used to leave to a human. A leak detected in a plant room used to mean an alarm and a scramble to the shutoff valve; now the same rule closes the valve itself and raises the alarm in the same evaluation. Cold storage drifting warm pushes its own setpoint correction. A tank at a high-level mark closes its inlet. Pick the target device and one of its existing commands, set each parameter as a fixed value or a CEL expression driven by the live reading, and the rule does the rest — recorded in the device's execution history like any other command.

[→ Running Device Commands](../kilo-iot-server/rules-engine/running-device-commands.md) · [→ Device Commands](../kilo-iot-server/devices/commands/README.md)

***

**Public command APIs**

The device-command endpoints are now exposed on the public REST API, so external systems can define and dispatch commands programmatically. Two new scopes — **Commands: Read** and **Commands: Write** — let you grant a key exactly the command access it needs and no more.

[→ Public REST API](../kilo-iot-server/api/public-rest-api.md) · [→ API Keys](../kilo-iot-server/settings/api-keys.md)

***

**iFrame widget — external context on the dashboard**

<figure><img src="../.gitbook/assets/iframe-widget-dashboard.jpg" alt="An embedded weather map in an iFrame widget on a dashboard, beside a 3D building twin and a tank-level gauge"><figcaption></figcaption></figure>

Not everything an operations team watches comes from a sensor. The new **iFrame** widget embeds a live external web page straight into a dashboard tile, so a corporate BI report, a regional weather map, a live traffic view, or a dependency's status page sits beside your device data instead of in another browser tab. Pick **iFrame** in the widget picker, paste the embed URL the source hands you under *Share → Embed* — just the `https://` link, not the whole `<iframe>` snippet — name the widget, and it renders live, refreshing on the source's own schedule. Embeds are limited to a reviewed list of supported services grouped by category in the picker, so a shared dashboard only ever shows pages the platform has vetted; if a source you need isn't listed, request it from the same panel.

[→ iFrame Widget](../kilo-iot-server/dashboards/adding-widgets/iframe-widget.md)

***

**Clearer device logs**

The device Logs tab now groups entries by the minute, so a busy minute with several batches reads as one tidy group instead of a cluttered stream. A status indicator in the device header reflects live connection and logging activity, so you can see at a glance whether new data is flowing in.

[→ Device Management](../kilo-iot-server/devices/device-management.md)

***

**Fixes and polish**

This release also clears a batch of stability and sign-in issues: more reliable organization selection after login, the alarm inbox refreshing correctly when you switch organizations, plan-limit handling that no longer blocks managing your devices and rules, consistent API-key scope labels, and assorted device-registration and command-creation fixes.

</details>

<details>

<summary>Scale Log. Release 3.5.0</summary>

<figure><img src="../.gitbook/assets/Kilo_Scale_Log_Release_3.5.0.jpg" alt="Kilo IoT Server 3.5.0 release banner"><figcaption></figcaption></figure>

Every release until now made the Kilo IoT Server a sharper pair of eyes. **3.5.0 gives it hands.** For the first time the platform goes genuinely **two-way**: a full family of six **Control widgets** — backed by the new **Device Commands** engine — lets you send actions straight back to your hardware. Switch a relay, dim and color-tune a luminaire, push a setpoint, reboot a controller — over MQTT or LoRaWAN, from a dashboard tile or the device page. Add a Text widget, a new Radial Gauge, and step-through rule debugging, and this is the most capable Kilo IoT Server yet. [kiloiot.io](https://kiloiot.io)

***

#### What's in This Release

* **Control widgets — a family of six** — Six dashboard control types — **Switch, Button, Simple Slider, Circular Slider, Vertical Slider, and Input** — each bound to a device command and reflecting the device's live state, so you operate a device right beside the readings that say whether you need to.
* **Device Commands** — The engine behind the controls. Define named, typed commands and dispatch them as downlinks over **MQTT or LoRaWAN**, with parameter validation, optional closed-loop verification, and a complete execution history.
* **Text widget** — Headings and notes to structure a busy operations dashboard into labeled sections.
* **Radial Gauge** — A sixth Last Data display type: a circular instrument dial with a configurable sweep angle and your conditions drawn as colored arcs.
* **Rule debugging** — Step through a rule node by node against a test payload, set breakpoints, inspect variables and CEL expressions, and control how side effects run — before you deploy to production.
* **Simplified upgrades** — Choosing a plan now goes straight to checkout with a single **Upgrade Plan** action, and plan limits apply by default.

***

**Device Commands — the platform goes two-way**

<figure><img src="../.gitbook/assets/device-command-editor.jpg" alt="The device command editor with routing, payload, and verification sections"><figcaption></figcaption></figure>

This is the headline of 3.5.0, and it changes what the platform *does*. Until now the Kilo IoT Server was a one-way data pipe: telemetry flowed in, and acting on it meant leaving the platform for a vendor app, a hand-built MQTT publisher, or a technician with a laptop. Device Commands closes that loop. A device's new **Commands & States** tab turns "control this device" into a modeled, reusable, auditable surface.

**Define once, run anywhere.** A command is a named action with typed parameters — a brightness level, a setpoint, an open/close. Operators run it without ever seeing the raw payload, byte layout, or topic. The same command concept delivers an **MQTT** downlink to a smart plug and a **LoRaWAN** downlink to a Class C controller; the platform handles the encoding for each.

**Closed-loop, with a full record.** Typed parameters keep inputs inside safe ranges. Optional verification confirms the device *actually acted* — not just that the message left the building. And every dispatch is recorded with its outcome — Pending, Confirmed, Soft warning, or Failed — giving operations and compliance a complete who-changed-what-and-when. Available for MQTT devices and **Class C** LoRaWAN devices (which listen continuously, so they're always ready to receive). A device becomes controllable the moment it has one command defined — which is also what makes it selectable for a Control widget.

[→ Device Commands](../kilo-iot-server/devices/commands/README.md)

***

**Control widgets — operate devices from the dashboard**

<figure><img src="../.gitbook/assets/control-dashboard.jpg" alt="A dashboard of Control widgets — a switch, a dial, a slider, and an input controlling a device"><figcaption></figcaption></figure>

If Device Commands is the engine, the Control widget is the control surface — and it isn't one widget, it's a **family of six**. Each binds to a device command and reflects the device's live state, so an operator can change a device right beside the readings that say whether they need to. When a device is offline or a binding is incomplete, the control greys out instead of sending into the void.

| Control type | Best for | Sends |
| --- | --- | --- |
| [Switch](../kilo-iot-server/dashboards/adding-widgets/control-widget/switch.md) | A persistent two-state condition (on/off, open/closed) | An on or off command as you toggle |
| [Button](../kilo-iot-server/dashboards/adding-widgets/control-widget/button.md) | A one-shot action (reset, open, start) | A single command per press |
| [Simple Slider](../kilo-iot-server/dashboards/adding-widgets/control-widget/slider-simple.md) | A numeric value on a horizontal track | A command parameter as you slide |
| [Circular Slider](../kilo-iot-server/dashboards/adding-widgets/control-widget/slider-circular.md) | A numeric value on a radial dial | A command parameter as you turn the dial |
| [Vertical Slider](../kilo-iot-server/dashboards/adding-widgets/control-widget/slider-vertical.md) | A numeric value on an upright track | A command parameter as you slide |
| [Input](../kilo-iot-server/dashboards/adding-widgets/control-widget/input.md) | An exact typed value | A command parameter when you press **Apply** |

[→ Control widget overview](../kilo-iot-server/dashboards/adding-widgets/control-widget.md)

***

**Text and Radial Gauge widgets**

<figure><img src="../.gitbook/assets/last-data-radial-gauge.jpg" alt="A Radial Gauge display showing a single reading on a circular dial with colored condition arcs"><figcaption></figcaption></figure>

Two more dashboard building blocks land alongside the controls. The **Text widget** drops headings and notes onto a board, so a dense NOC-style screen reads as organized sections instead of an undifferentiated grid of tiles. And the **Radial Gauge** joins the Last Data widget as its sixth display type — a circular instrument dial with a configurable sweep angle and your conditions drawn as colored arcs, ideal for a headline reading like a tank level or load percentage.

[→ Text widget](../kilo-iot-server/dashboards/adding-widgets/text-widget.md) · [→ Radial Gauge display](../kilo-iot-server/dashboards/adding-widgets/last-data-widget/radial-gauge.md)

***

**Step-through rule debugging**

Automation you can trust means seeing exactly what a rule does before it runs for real. The visual rule editor now includes an interactive debugger: feed a rule a test payload and walk its execution one node at a time, pausing on breakpoints, watching variables change, and evaluating each CEL expression as it fires. A debug toolbar drives the session — step into, step over, run, run past breakpoints, and stop — so you can prove a rule behaves before deploying it.

[→ Debugging Rules](../kilo-iot-server/rules-engine/debugging-rules.md)

***

**Simplified plan upgrades**

Moving to a paid plan is now a single step: choose a tier and **Upgrade Plan** takes you straight to secure checkout, with no extra confirmation screens in between. Plan limits apply by default.

[→ Subscription](../kilo-iot-server/settings/subscription.md)

</details>

<details>

<summary>Scale Log. Releases 3.2.0, 3.3.0, 3.4.0</summary>

<figure><img src="../.gitbook/assets/Kilo_Scale_Log_Release_3.4.0.jpg" alt=""><figcaption></figcaption></figure>

Kilo IoT Server 3.4.0 is the release the major-version jump from 3.1 to 3.4 exists for, and it lands with the feature the whole platform has been building toward: the **Digital Building Twin** — a live IoT digital twin of your real-world property. Bind any sensor in your deployment to any object on a 3D scale model — a parking bay in the lot, a boom barrier at the entrance, an entrance gate, a dumpster on the loading dock, a smoke detector in the server room, an AC unit on the roof, a water tank in the basement — and the scene recolors live as readings flow. Smart-parking lots, perimeter security, waste management, multi-floor building interiors: one model, one set of sensor bindings, one spatial surface to operate from. Draw the property in 2D and 3D, or trace its outline onto an aerial map and anchor everything to its real GPS coordinates. Alongside the Digital Building Twin, dashboard authors gain two new single-value visualisations for the Last Data widget — Tube and Gauge. 3.2.0 and 3.3.0 shipped along the way as small maintenance releases; their notes are folded into this entry. [kiloiot.io](https://kiloiot.io)

***

#### What's in This Release

* **Digital Building Twin** — Bind any sensor in your deployment to any object on a live 3D model of your real-world property, and watch the scene recolor as readings flow. Smart-parking bays, boom barriers, entrance gates, dumpsters, AC units, smoke detectors, water tanks, desks — anything in the 60+ object catalog. Multi-floor buildings and outdoor lots in one scene; draw in 2D and 3D, or trace from an aerial map; the whole property anchored to real GPS coordinates.
* **Tube Widget** — New display type for the Last Data widget — a vertical filled tube with configurable tick marks and conditional coloring
* **Gauge Widget** — New display type for the Last Data widget — a horizontal track gauge with condition bands, a position marker, and metric icons
* **Connectors sidebar access fix** — The Connectors entry no longer appears in the sidebar for users without permission on the resource
* **Overview surfaces alarm activity** — The Overview page now lists active alarms and links directly to the Alarm application
* **Transport layer reliability** — Fail-fast schema readiness and rolling-restart-safe session handling on the data-ingestion transport

***

**Digital Building Twin**

<figure><img src="../.gitbook/assets/3d_Scene_Screen.jpg" alt="Digital Building Twin recoloring live across a facility — parking bay A123 in red (occupied), A124 in green (vacant), color-coded waste containers, and conditional sensor markers across rooms"><figcaption></figcaption></figure>

The Digital Building Twin is Kilo's live IoT digital twin of a real-world property. Sensors from your deployment bind directly to the objects on a 3D scale model — a warehouse, an office floor, a parking lot, a retail site, a server room, a residential block, an industrial yard — and the scene recolors as readings flow in. Open a dashboard, add the Digital Building Twin widget, switch to edit mode, and start drawing — there's no separate CAD program, no external 3D engine, no plugin install.

**Bind any sensor to any real-world object**

This is the centerpiece. Every scene element — a parking bay marked off in the lot, a boom barrier at the entrance, an entrance gate, a public dumpster on the loading dock, a smoke detector mounted to a ceiling, an AC unit on the roof, a water tank in a basement, a desk on a floor, a wall of a room, an entire floor — can be bound to an IoT sensor from your deployment. Open the Sensors panel, pick a data source, select the sensor metric, then point-and-click the scene element(s) that sensor governs.

Bindings are many-to-many in spirit. One sensor can color a parking spot AND its label. One desk can carry an occupancy binding AND a temperature binding. One dumpster can show its fill level on the body and its lid-open state on the label. There is no artificial restriction on which node types accept a binding — bind a sensor to a room by binding it to that room's walls or floor zone, bind a sensor to a vehicle by binding it to the parked car model, bind a sensor to a piece of equipment by binding it to the catalog item that represents it.

**Conditional coloring driven by live values**

Every binding carries a set of **condition rules** — the same condition model used by the Last Data, Chart, and Image widgets:

* **Number ranges** — color when the value falls in a range (e.g. 0–25 = green, 25–28 = amber, 28+ = red on a room temperature sensor; or 0–60% = green, 60–85% = amber, 85+% = red on a dumpster fill sensor)
* **String match** — color when the value equals an exact string (e.g. `occupied` = red, `vacant` = green on a parking sensor; `raised` = green, `lowered` = red on a boom barrier)
* **Boolean** — color when the value is true or false (e.g. gate open = red, gate closed = green)

Conditions are priority-ordered: the first matching rule wins. A default color applies when no condition matches. As live values flow in, the model recolors in real time — operators see facility state at a glance: every red parking spot is occupied, every amber dumpster is filling up, every red boom barrier is down, every green desk is free, every amber AC unit is running outside its setpoint.

**Live values overlaid in the scene**

Sensors can also be **pinned** to a specific point in the scene — a drop-pin marker that renders the binding's current value as a label, anchored to whichever floor the pin was placed on. Markers can be toggled globally for clean screenshots and toggled back for operations.

**Build the model two ways**

There are two entry paths into a property model, and they compose freely:

* **Draw from scratch in 2D or 3D** — Start with an empty site and place walls, doors, windows, fences, and structural elements. The editor exposes both a 2D floor-plan view and a 3D walk-through view of the same scene, so you can sketch the geometry top-down and then verify it in three dimensions. Undo, redo, and a scene tree give you full editorial control.
* **Trace from the real-world map** — Open the GPS map-trace dialog and sketch a building outline directly onto an aerial map. The editor converts the traced outline into walls and anchors the building to the GPS coordinates of the trace, so the model sits on the planet exactly where the physical property does.

A scene can carry **multiple floors**, switched via the Level selector — a multi-storey warehouse, an office tower, an underground car park stacked beneath a building, or a layered facility is one model with one set of bindings spread across floors.

**A library of 60+ objects, indoor and outdoor**

The editor ships with a built-in catalog of more than 60 ready-to-place 3D objects. The outdoor and infrastructure items are central to the IoT use cases — parking spots, traffic barriers, boom barriers, gates, public trash bins and dumpsters, AC condensers (residential and rooftop), water-softener tanks, vehicles — and the interior items make per-room and per-zone bindings expressive: smoke detectors, AC units, water boilers, water heaters, water pumps and pump stations, ceiling and floor lamps, desks, chairs, sofas, beds, kitchen and bathroom fixtures, plants and decor.

Full catalog at a glance:

* **Furniture** — sofas, armchairs, dining and office chairs, coffee and dining tables, office tables, beds (single, double, bunk), bookshelves, dressers, closets, wall shelves, columns, carpets, plants, trash bins
* **Kitchen** — stove, fridge, counter, microwave
* **Bathroom** — toilet, bathtub, sinks (vessel and wall-mount), faucets
* **Appliance** — ceiling lamps, floor and table lamps, TVs, computers, washing machines, AC units, smoke detectors, water boilers, gas water heaters, water pumps and pump stations, water-softener tanks
* **Outdoor** — fir trees and bushes, patio umbrellas, **parking spots**, vehicles, AC condensers (residential and rooftop), traffic barriers, gates, public trash bins and dumpsters

Each object is a measured, properly-scaled 3D model. Many attach to walls or ceilings automatically. Drag from the catalog strip, drop onto the scene, position with the placement tool.

**GPS anchoring — the spatial base**

Buildings can be anchored to GPS coordinates by tracing them on the real-world map at build time, and individual scene points can be anchored to a lat/lng manually from the bindings panel. Together, these anchors create the spatial base for location-aware IoT workflows.

**What this unlocks**

A short tour through the kinds of deployments the Digital Building Twin is built for:

* **Smart-parking visibility** — Bind occupancy sensors to individual parking bays in the lot; a glance at the model tells you which bays are taken (red) and which are free (green). Bind the entrance boom barrier's state sensor to the barrier model so its current position colors the same scene.
* **Perimeter and access monitoring** — Bind open/closed sensors to entrance gates, boom barriers, and doors to see the perimeter state across an entire facility from one surface.
* **Waste-container fill tracking** — Bind fill-level sensors to dumpsters and public bins placed on the site map; conditional coloring takes each container from green (empty) through amber (filling) to red (ready for pickup).
* **Building-interior conditions** — Bind temperature, humidity, CO₂, and air-quality sensors to rooms, floors, and AC units to see which zones are inside spec and which need attention. Smoke detectors and water-leak sensors light up the moment they trip.
* **Critical-asset state** — Bind level sensors to the water tanks, boilers, and softener tanks already in the catalog so the tank model itself reads as a level indicator at facility scale.

The Digital Building Twin shows you what's happening across the property. The rules engine reacts to the same sensor stream when an action is needed — both work against the same bindings.

**Where to find it**

Add a Digital Building Twin to any dashboard via the standard Add Widget flow, then open the widget's editor to draw, populate, and bind. Like every other widget, it lives in the dashboard's folder hierarchy, follows organization-level sharing and ABAC permissions, and resizes on the dashboard grid.

[→ Digital Building Twin](../kilo-iot-server/dashboards/adding-widgets/digital-building-twin/README.md)

***

**Tube Widget**

The Last Data widget gains a **Tube** display type — a vertical filled-tube visualisation that maps the current metric value against a configured range. It suits any reading an operator can picture as a level, whether the value filling up or draining down is what matters — storage-tank levels, fuel reserves, water cisterns, pressure indicators, and beyond.

Tube widgets carry the same configuration surface as the rest of the Last Data widget family: multiple data sources per tile, per-metric conditional coloring, custom units, configurable tick-mark density, and an optional legend. Color conditions are priority-ordered — the first matching rule determines the fill color.

[→ Last Data Widget](../kilo-iot-server/dashboards/adding-widgets/last-data-widget.md)

***

**Gauge Widget**

A second new Last Data display type — **Gauge** — renders the current value on a horizontal track, with each condition shown as a color-coded band and a marker that slides to the live reading. Each metric carries an icon that appears alongside the gauge for at-a-glance identification.

Gauges fit single-value dashboards where the threshold matters as much as the reading — temperature ranges in cold storage, RPM bands on industrial equipment, battery levels on field assets, capacity utilisation on connected machinery, and signal-strength indicators for remote installations.

Tube and Gauge are added to the same widget-type selector that previously offered Number, Doughnut, and Pie — choose them from the standard Last Data widget configuration flow.

[→ Last Data Widget](../kilo-iot-server/dashboards/adding-widgets/last-data-widget.md)

***

**Connectors Sidebar Access Fix**

A correctness fix in the access-control rules governing the management console: users without permission on the Connectors resource no longer see the Connectors entry in the sidebar. Visibility of the entry now matches the underlying authorization decision — consistent with every other ABAC-gated page in the platform.

[→ Users and Permissions](../kilo-iot-server/account/users-and-permissions.md)

***

**Overview Surfaces Alarm Activity**

The Overview page receives a dedicated alarm panel that lists active alarms in the current organization and links directly into the Alarm application. Operators no longer need to leave the landing surface to triage incoming alerts — the most-active items are surfaced on entry to the platform.

[→ Inbox and Resolution](../kilo-iot-server/alarm/inbox-and-resolution.md)

***

**Transport Layer Reliability**

Two targeted hardening changes to the data-ingestion transport:

* **Fail-fast schema readiness** — The transport no longer starts in a degraded state when its persistence schema is unavailable at boot. Schema-readiness errors are now surfaced as fast-fail startup errors with the original cause logged, preventing silent failures that previously produced opaque downstream errors at runtime.
* **Rolling-restart safety** — Each transport instance now claims a unique session identity on the messaging broker and explicitly clears its prior session on connect. Rolling restarts of the broker — and rolling redeploys of the transport itself — proceed without stuck subscriptions or duplicate-client rejections.

Together these changes remove a class of incidents where downstream services were unable to look up device connectivity state because the transport had started in a degraded mode without surfacing the cause.

</details>

<details>

<summary>Scale Log. Release 3.1.0</summary>

<figure><img src="../.gitbook/assets/Kilo_Scale_Log_Release_3.1.0.jpg" alt=""><figcaption></figcaption></figure>

Kilo IoT Server 3.1.0 extends the platform's connectivity model with External MQTT support, completing the connector framework's first expansion since 3.0.0. Programmatic access is now available through an API key system with granular scope control, rotation, and revocation. The subscription tier structure has been restructured and repriced across the full range — from the free evaluation tier to the Max plan. Alarm management receives targeted precision improvements: one-time notification semantics, mandatory escalation recipient validation, and last-trigger visibility for operational triage. [kiloiot.io](https://kiloiot.io)

***

#### What's in This Release

* **MQTT Connector** — External MQTT broker support added to the connectivity framework; connect any MQTT-publishing device or system without a LoRaWAN gateway
* **Map Widget** — New dashboard widget that plots a tracker's current position on an interactive map and displays the current value of any selected metric the device transmits; includes live view and historical route playback
* **API Keys** — Scoped programmatic access with key lifecycle management: create, rotate, and revoke credentials for backend integrations
* **Subscription Plan Restructure** — Revised tier names, pricing, and limits across all plans with a new Individual tier for custom deployments
* **Alarm System Precision** — One-time notification mode, mandatory recipient validation in escalation chains, and last-trigger timestamps in the alarm definitions table

***

**MQTT Connector**

<figure><img src="../.gitbook/assets/mqtt-connector-type-selector.jpg" alt="Add connector dialog showing External MQTT and Cloud MQTT options"><figcaption></figcaption></figure>

Kilo IoT 3.1.0 adds External MQTT as the third connector type in the platform's modular connectivity framework, alongside LoRaWAN and Vehicle Tracker.

**Architecture**

The MQTT connector follows the same three-level model established in 3.0.0: **Connector** (protocol type) → **Connection** (organization-scoped instance with broker credentials) → **Device** (registered through the connection with per-device topic routing). Connection-level configuration holds broker credentials and authentication. Topic routing, payload mapping, and metric binding are configured per device — the same normalized measurement pipeline applies regardless of connector type.

**External MQTT Support**

Operators connect the server to any MQTT broker they operate or control. Supported broker URL schemes: `mqtt://`, `mqtts://`, `tcp://`, `ssl://`. Authentication options:

* **Anonymous** — No credentials required
* **Username / Password** — Standard MQTT credential pair
* **TLS / Certificate** — Mutual TLS with CA certificate, client certificate, and client key (PEM-encoded)
* **Token** — JWT-style token authentication

Sensitive fields — passwords, tokens, certificates — are encrypted at rest. GET and LIST responses mask these fields. Authentication credentials are never re-exposed after initial creation.

**Per-Device Topic Routing**

Topic routing is configured per device rather than per connection. The routing model supports two device identification strategies:

* **Topic-based identification** — The device identifier is extracted from a positional segment in the MQTT topic using a `{{deviceId}}` placeholder. Example: `factory/sensors/{{deviceId}}/data`
* **Payload-based identification** — The device identifier is extracted from a JSON field in the message body, specified by path

Telemetry topics support an additional `{{value}}` placeholder for single-value extraction from topic segments. When no telemetry topics are configured, the server parses the full JSON payload using flattened key paths — compatible with standard automation bridge formats that publish flat JSON device payloads.

**Operational Impact**

The MQTT connector eliminates the requirement for LoRaWAN infrastructure when connecting IP-native devices. Building management systems, industrial PLCs, energy meters, and any device already publishing to an MQTT broker can be onboarded without protocol conversion or gateway deployment. The same Digital Twin model, payload normalization pipeline, and sensor template library that governs LoRaWAN devices applies to MQTT devices without modification.

***

**API Keys**

Kilo IoT 3.1.0 introduces a production-grade API key system enabling controlled programmatic access to the server's data and management APIs.

**Scope-Based Access Control**

Each API key carries an explicit permission set selected at creation. Scopes follow a resource-action model and cover the full operational surface of the platform: connections, dashboards, devices, events, logs, organizations, rules, sensors, and users — each with independent read and write grants. Integration systems receive precisely the access they require with no implicit elevation.

**Key Lifecycle**

API keys follow a three-state lifecycle:

* **Active** — Key is valid and authenticates requests
* **Rotated** — A replacement key has been issued; this key no longer authenticates
* **Revoked** — Key is permanently disabled; remains visible in the table for audit continuity

**Rotation** generates a new key and immediately invalidates the predecessor. The new key is displayed once at rotation and never again — consistent with the creation UX. Rotated keys appear in the table with their historical metadata intact.

**Revocation** permanently disables a key. Revoked keys remain in the table — deletion is not supported, preserving the audit record of every key ever issued for the organization.

**Key Display Policy**

The full key value is displayed exactly once: immediately after creation and immediately after rotation. After the dialog is closed, only the key prefix is retained in the interface. This is enforced at the API level — the server does not store or return the full key value after initial issuance.

**Operational Table**

The API keys table surfaces the operational state of every key: name, prefix, active scopes, lifecycle status, creation date, configured expiry, and last-authenticated timestamp. Default sort order is newest first.

***

**Subscription Plan Restructure**

Kilo IoT 3.1.0 introduces a revised subscription tier structure with updated names, pricing, and a new Individual tier for deployments that exceed the fixed plan parameters.

**Kilo IoT Server Plans**

| Tier | Monthly Price |
|---|---|
| Free | — |
| Starter | €25 |
| Pro | €145 |
| Business | €379 |
| Max | €659 |
| Individual | Custom — contact sales |

The Individual tier replaces the prior Enterprise designation. Organizations with requirements that exceed the Max plan parameters — device count, rule limits, retention period, or support terms — engage directly with the sales team for a scoped agreement.

Plan changes take effect through Stripe-integrated billing. Upgrades are processed immediately. Subscribers on annual terms retain their billing cycle on plan change.

***

**Map Widget**

<figure><img src="../.gitbook/assets/map-widget-configuration.jpg" alt="Map widget configuration showing device and metric selection with live map preview"><figcaption></figcaption></figure>

<figure><img src="../.gitbook/assets/map-widget-route-history.jpg" alt="Map widget showing historical route playback with dashed route line on the dashboard"><figcaption></figcaption></figure>

Kilo IoT 3.1.0 introduces the Map widget as a native dashboard widget type, extending the platform's visualization layer beyond static charts and numeric displays to location-aware, geospatial monitoring.

**Tracker Data on the Dashboard**

The Map widget connects to any tracker-type device registered on the platform and renders its position as a live marker on an interactive map. Unlike the device detail map view, which is scoped to a single device page, the Map widget is a configurable dashboard tile — it participates in the same folder hierarchy, sharing model, and layout system as every other dashboard widget. A single dashboard can carry multiple Map widgets, each tracking a different asset.

**Selected Metric Display**

Location alone is insufficient for operational monitoring. The Map widget resolves this by surfacing selected device metrics alongside the position marker. When configuring the widget, operators select which fields transmitted by the tracker to display — speed, battery level, temperature, signal quality, fuel level, or any mapped metric the device sends. The selected metric's current value appears on the marker, with color derived from the metric's configured conditions. A green marker at 42 km/h and a red marker at 0 km/h with engine running signal operationally different states at a glance.

**Configuration**

The widget is configured through the standard two-tab panel:

* **Datasource tab** — Select the tracker device. The widget identifies the device's latitude and longitude metrics. Select additional fields transmitted by the tracker to display alongside location.
* **Appearance tab** — Assign a name, description, map theme (Light or Dark), and toggle the data legend.

**Historical Route Mode**

The Map widget supports a date-range history mode accessible from the widget's menu. Selecting a date range queries the device's recorded position history for that period and renders the route as a line connecting sequential GPS points. The map auto-fits to the route extent. Operators can inspect a delivery route, verify a field technician's site coverage, or reconstruct the movement history of any tracked asset without leaving the dashboard. Clearing the date range returns the widget to live tracking mode.

***

**Alarm System Precision**

Kilo IoT 3.1.0 delivers targeted improvements to alarm definition authoring, escalation chain validation, and operational triage visibility.

**One-Time Notification Mode**

Alarm definitions support a one-time delivery option: a single notification is dispatched when the alarm condition becomes active, with no repeat until the alarm resolves and re-triggers. The form surface makes the behavior explicit — when one-time mode is enabled, the form displays the active repeat policy for the selected severity level alongside the override control. Operators see the platform default and the override in the same view, eliminating ambiguity about which cadence governs the alarm.

**Mandatory Escalation Recipients**

The Notify field in each escalation step is now enforced as a required field. Alarm definitions cannot be saved with an escalation step that has no recipients configured. This prevents misconfigured alarms from entering the active rule set with silent escalation chains.

**Last Trigger Visibility**

The alarm definitions table now exposes a Last Trigger timestamp column — the most recent timestamp at which that alarm definition fired. Operations teams can assess alarm activity across the full definition inventory without navigating into individual alarm event history. High-frequency or unexpectedly silent alarms are immediately identifiable from the definitions list.

</details>

<details>

<summary>Scale Log. Release 3.0.0</summary>

<figure><img src="../.gitbook/assets/Kilo_Scale_Log_Release_3.0.0.jpg" alt=""><figcaption></figcaption></figure>

Kilo IoT Server 3.0.0 delivers a ground-up rearchitecture of the platform's core infrastructure. The connectivity layer has been replaced with a modular framework that abstracts protocol handling into pluggable connector types. Device management now operates on a Digital Twin model with inline payload normalization — eliminating the need for manual onboarding of new device types. A BPMN-based automation engine provides enterprise-grade rule authoring with full version control, validated builds, and zero-downtime deployment. Operational alerting supports five severity tiers with multi-step escalation policies delivered across email, SMS, and native mobile push notifications. Dashboard widgets are now fully operator-configurable with per-metric conditional formatting. Multi-tenant access control is enforced through ABAC with complete audit logging. [kiloiot.io](https://kiloiot.io)

***

#### What's in This Release

* **Modular Connectivity Framework** — Pluggable protocol adapters with LoRaWAN and OBD2/CAN vehicle tracker support at launch
* **Device Lifecycle and Data Normalization** — Digital Twin device model with inline payload mapping and sensor template libraries
* **Visualization and Monitoring** — Operator-configurable widgets with threshold-driven formatting and a new facility Image Widget
* **Production Automation Engine** — BPMN workflow designer with CEL expressions, artifact versioning, and managed deployment
* **Operational Alerting and Escalation** — Severity-based alarm routing with escalation chains and mobile push delivery
* **Multi-Tenant Governance and Compliance** — Organization isolation with Attribute-Based Access Control and immutable audit logs

***

**Modular Connectivity Framework**

Kilo IoT 3.0.0 replaces protocol-specific device onboarding with a unified connectivity model. Every protocol integration is now encapsulated as a Connector — a modular adapter that defines how a particular class of devices communicates with the server.

**Architecture**

The framework operates at three levels: **Connector** (protocol definition) → **Connection** (organization-scoped instance with credentials and configuration) → **Device** (registered through the connection and bound to the server's data pipeline). Adding support for a new protocol no longer requires platform-level engineering — it requires a new connector type.

**Available Connectors**

* **LoRaWAN (Integrated LNS)** — Kilo IoT includes an integrated LoRaWAN Network Server that handles device activation, uplink and downlink routing, deduplication, and key management. No external LNS infrastructure is required.
* **Vehicle Tracker (OBD2/CAN)** — Purpose-built for fleet and asset monitoring hardware. Over 2,000 vehicle tracker models are preconfigured. Registration generates a dedicated ingestion endpoint per device.

Connections are organization-scoped with protocol-specific configuration. LoRaWAN connections require device EUI, application key, frequency band, and device class. Tracker connections require device identifier, phone number, and hardware model.

**Scalability Impact**

Under the previous architecture, each new protocol demanded cross-cutting changes to the server's ingestion pipeline. The connector model decouples protocol handling from the core data path. New device protocols are introduced as connector definitions — a configuration record and an optional management interface — without modifying the platform's transport or normalization layers.

***

**Device Lifecycle and Data Normalization**

Every device registered on Kilo IoT Server is represented as a Digital Twin — a persistent, composite model that captures the device's identity, physical binding, sensor configuration, measurement history, and operational metadata. The deliberate separation of the logical device model from physical hardware binding lays the groundwork for device emulation — enabling teams to architect and validate a complete deployment using emulated devices before commissioning physical hardware incrementally.

**Structured Device Management**

Device configuration follows a four-stage workflow:

1. **Identity** — Assign a name and attach reference photography for field identification during maintenance or commissioning.
2. **Connection Binding** — Associate the device with a connector. Specify protocol credentials: EUI and application key for LoRaWAN devices, or device identifier and model for vehicle trackers.
3. **Metric Configuration** — Select sensor templates and map raw payload fields to normalized measurement parameters. The platform surfaces the live device payload — every field name, current value, and last transmission timestamp — directly in the configuration interface.
4. **Event History** — Access the complete raw telemetry stream with date range filtering for diagnostics and commissioning verification.

**Inline Payload Normalization**

This capability eliminates a critical operational bottleneck. In previous releases, integrating a device from an unsupported manufacturer required a support request to create database-level field mappings. Prototype hardware and devices in active development could not be onboarded at all.

Kilo IoT 3.0.0 exposes the raw ingestion payload in the metric configuration interface. Operators see every field the device transmits and map each one to a sensor template through a structured selection workflow:

1. Select a sensor template from the organization's library (e.g. "Ambient Temperature", unit: °C, value type: FLOAT)
2. Bind the template to the raw payload field (e.g. map field `"t"` to Ambient Temperature)
3. The mapping takes effect immediately — normalized data propagates to dashboards, automation rules, alarm evaluations, and historical queries

The capability extends to any hardware the server can receive data from — including devices in pre-production validation where payload schemas are still evolving, industrial sensors from niche manufacturers with undocumented telemetry formats, and legacy field equipment that transmits encoded identifiers rather than descriptive field names.

**Normalization Architecture**

The normalization pipeline is structured as a four-level hierarchy. At the top, **Normalized Keys** represent the measurement domain — what is being measured (e.g. "Ambient Temperature", "Supply Voltage"). **Sensor Templates** bind each key to engineering units, value constraints, and data classification. **Sensors** instantiate templates on specific devices, enabling per-device configuration. **Sensor Mappings** resolve the final link between a sensor instance and the raw field name in the device payload. This taxonomy is defined at the organization level and enforced consistently across every device in the deployment — independent of hardware vendor or firmware revision.

**Additional Capabilities**

* Sensor template libraries with standardized keys and units — define once, apply across every deployment
* Inline payload mapping — no support tickets, no deployment-blocking dependencies
* Hardware binding and rebinding — replace physical devices without losing configuration or telemetry history
* Device photography — attach reference images for field teams and asset management
* Operator metadata — add deployment-specific attributes for filtering, grouping, and reporting
* Bookmarked devices — pin frequently accessed devices for rapid navigation

***

**Visualization and Monitoring**

Kilo IoT 3.0.0 delivers a fully operator-configurable dashboard system. Organize monitoring views into folder hierarchies — by site, building, department, or any operational taxonomy. Every widget supports multiple data sources, custom metric selection, and conditional visual formatting driven by operator-defined rules.

**Threshold-Driven Conditional Formatting**

Widgets no longer present data with static styling. Operators define per-metric display conditions that adapt to operational context. The same temperature sensor can drive different visual indicators depending on where it is deployed:

* In a warehouse receiving area: 20°C renders with a standard indicator (within specification)
* In a cold storage unit: 20°C renders with a critical indicator (compliance violation)

Conditions support numeric ranges, string matching, and boolean evaluation. Multiple conditions per metric are evaluated in priority order — the first match determines the visual state. Operators configure custom units, iconography, and color assignments per metric.

**Facility Image Widget (New)**

Deploy a site floor plan or facility layout as an interactive monitoring surface. Position sensor indicators at precise coordinates on the image. Each indicator displays live telemetry and applies conditional formatting in real time — providing immediate spatial awareness of operational conditions across an entire facility.

The Image Widget supports multiple layers for multi-floor buildings or segmented facilities. Switch between floors to maintain full situational awareness from a single dashboard widget.

**Real-Time Value Display**

Monitor current device readings using configurable numeric, doughnut, or pie visualizations. Aggregate multiple devices and metrics in a single widget. Conditional formatting highlights deviations from expected operating parameters.

**Historical Analysis**

Examine telemetry trends with configurable line and bar charts. Define threshold bands that color-code data regions — making it immediately visible when measurements enter warning or critical ranges. Multiple data sources with adjustable time windows support both real-time monitoring and retrospective analysis.

***

**Production Automation Engine**

Kilo IoT 3.0.0 introduces an enterprise-grade automation engine built on BPMN (Business Process Model and Notation). The engine is designed for production reliability — every rule is version-controlled, validated before deployment, and reversible without data loss.

**Visual Workflow Design**

Automation rules are composed on a BPMN-standard visual canvas. Operators construct processing flows by arranging and connecting typed nodes: start events receive sensor data, exclusive gateways evaluate branching conditions, script tasks execute transformation logic, enrichment nodes correlate data across multiple devices, alarm nodes trigger the notification pipeline, and boundary error events provide fault-tolerant exception routing.

**CEL Expression Language**

Rule conditions and transformations are authored in CEL (Common Expression Language) — a compiled, sandboxed expression language developed by Google. CEL enables operators to express complex multi-variable conditions that exceed the capabilities of simple threshold comparisons:

```
sensor.co2_ppm > 1000 && sensor.ventilation_status == "off"
sensor.cold_storage_temp > -15 || sensor.door_open_duration > 300
sensor.vibration_rms > 4.5 && time.now.hour >= 6 && time.now.hour <= 22
```

CEL evaluates deterministically with no filesystem access, no unbounded iteration, and no side effects. Technical reference: [cel.dev](https://cel.dev).

**Concurrent Editing Protection**

The platform enforces exclusive edit locks on active rules. Team members see the current lock holder and lock duration. Session timeout triggers an automatic save before lock release. Organization administrators can force-release locks when operational urgency demands it — forced releases preserve all pending changes.

**Continuous Auto-Save**

Rule state is persisted automatically at configurable intervals, on editor close, and before session expiration. Manual save is available at any time. A persistent status indicator displays the current save state — in progress, confirmed, or error — ensuring operators always know whether their work is persisted.

**Version Control and Rollback**

Every save operation produces a discrete version entry. Operators can label versions, compare any two revisions, and restore a previous version with a single action. Version restoration is non-destructive — the superseded version is preserved in the history timeline.

**Validated Build and Deployment Pipeline**

Rules are compiled into versioned deployment artifacts through a build step that performs structural validation — verifying flow completeness, expression correctness, and connection integrity. Failed validation prevents artifact creation. Validated artifacts deploy to the runtime with a single action. Running rules can be stopped immediately. Previous builds remain available for instant rollback.

**Soft-Delete Recovery**

Deleted rules are retained in a recovery queue with configurable retention. Any rule can be restored to active status before the retention window expires.

***

**Operational Alerting and Escalation**

Kilo IoT 3.0.0 delivers a structured alert management system that routes notifications through configurable escalation chains with multi-channel delivery.

**Mobile Notification Delivery**

Native mobile applications for Android and iOS enable field personnel and on-call engineers to receive push notifications directly on their devices. Critical operational alerts reach the responsible team without requiring access to a workstation.

**Centralized Alert Console**

All active and historical alerts are consolidated in a unified inbox, sorted by severity. Each alert links directly to the originating automation rule. Operators acknowledge and resolve alerts from the console to maintain operational accountability.

**Severity-Based Classification**

Alert definitions support five severity tiers — Critical, High, Medium, Low, and Info — each governing escalation behavior and delivery urgency. Escalation policies define multi-step notification chains: specify the recipient, the delivery channel, and the delay interval before escalating to the next tier.

**Delivery Channels**

* **Email** — Detailed alert payloads delivered to operator inboxes
* **SMS** — Time-critical text notifications for on-call personnel
* **Push** — Native mobile delivery to Android and iOS devices

Channel activation requires verification — email confirmation link or SMS validation code. Notification repeat intervals are configurable per alert to prevent operator fatigue during sustained alarm conditions.

**Operational Schedules**

Weekly delivery windows with timezone awareness control when notifications are dispatched. Non-critical alerts are suppressed during designated quiet periods. Accumulated alerts are delivered when the schedule resumes, ensuring no events are silently dropped.

***

**Multi-Tenant Governance and Compliance**

Kilo IoT 3.0.0 implements a comprehensive organizational isolation model with Attribute-Based Access Control and immutable activity logging.

**Organizational Isolation**

Each user account is provisioned with a personal organization at registration. Additional organizations can be created for client deployments, project teams, or operational divisions. Every organization maintains fully isolated resources — devices, connectors, dashboards, automation rules, alarm configurations, and subscription billing exist within strict tenant boundaries.

**Attribute-Based Access Control (ABAC)**

Kilo IoT replaces traditional Role-Based Access Control with ABAC — a dynamic permission model that evaluates access decisions based on multiple contextual attributes: organizational membership, page-level authorization, resource ownership, and operator context. A system integrator can be granted edit permissions on a single client dashboard without exposing any other organizational resources. ABAC eliminates the role proliferation and permission workarounds that characterize traditional RBAC deployments.

Operators are invited to organizations with precisely scoped permissions assigned at the page and resource level.

Organization administrators configure tenant settings including display name, corporate email identity, and branding. Users with membership in multiple organizations switch between them without re-authentication.

**Immutable Audit Trail**

Every organizational membership event is recorded: invitation dispatch, user acceptance, permission modification, and user removal. The audit log supports search and filtering by actor and event category. Access to audit records is governed by a dedicated permission — only authorized operators can review organizational activity. This provides the traceability required for regulatory compliance and internal security reviews.

**Subscription Management**

* Evaluation tier — provision up to 2 devices without payment enrollment
* Plan-enforced resource limits displayed in the management interface
* Version history retention governed by subscription tier
* Stripe-integrated billing and payment processing

</details>

<details>

<summary>Scale Log. Release 2.2.1</summary>

<figure><img src="../.gitbook/assets/Kilo_Scale_Log_Release_2.2.1.jpg" alt=""><figcaption></figcaption></figure>

### Major Changes

#### Stripe Bank Card Integration

**Features**

* Card Linking: Users can now connect their bank card through Stripe to activate free trial subscriptions
* Card Management: Users can view and manage linked cards in their Stripe account
* Card Removal: Users have the option to unlink/remove their bank card at any time

**Security**

* All payment data is processed securely through Stripe's PCI-compliant infrastructure

### &#x20;Minor Changes

#### Stripe Subscription Management Fix

**Fixed**

* Users now have only one active order after upgrading subscription plan
* Corrected order replacement logic to ensure previous subscription order is properly canceled when upgrading

**Improved**

* Enhanced subscription upgrade flow to properly transition between tariff plans
* Improved Stripe order management to ensure clean subscription changes
* Updated order lifecycle handling during tariff plan upgrades

**Technical Changes**

* Implemented proper order cancellation/replacement logic during subscription upgrades
* Added validation to prevent duplicate active orders for same user

#### Frontend Technical Debt Cleanup

**Refactored**

* Core UI components: Button, Tab, Text Field, Select, Typography
* Improved consistency and maintainability across component library

**Removed**

* Deprecated legacy components
* Unused translation keys

**Improved**

* Enhanced component reusability and type safety
* Reduced bundle size
* Cleaner component APIs

</details>

<details>

<summary>Scale Log. Release 2.2.0</summary>

<figure><img src="../.gitbook/assets/Kilo_Scale_Log_Release_2.2.0.jpg" alt=""><figcaption></figcaption></figure>

#### **Scale Log 2.2.0 is one of the biggest releases of the year — and this Weightlog is a great way to close it out strong.**

This update introduces several major platform capabilities that move Kilo into a new phase of scalability — giving teams more reliable alerting, better dashboard organization, and stronger tools for managing multi-user deployments.

Most importantly, **KILO 2.2.0 improves the day-to-day operations of real deployments**: users can now receive critical alerts via **SMS**, organize dashboards into a **folder hierarchy**, and manage organizations with more control through ownership transfers and editable settings. These changes make Kilo more reliable in the field, easier to operate across teams, and easier to scale as deployments grow.\
\
Major Changes

***

#### Add SMS as a Notification Channel

**New Feature: SMS Notification Support**

The Notification Center now supports **SMS alerts**, enabling users to receive important notifications directly on their phone. This improves reliability for time-sensitive events and gives teams another channel when email is delayed or missed.

**SMS Notification Capabilities**

* SMS notification channel with phone verification flow
* Phone number input and verification code interface
* Toggle control for enabling/disabling SMS notifications
* Error messages for invalid or expired verification codes
* Duplicate phone number detection

**How to Use**

1. Navigate to **Notifications → Settings**
2. In the **SMS Notifications** section, click **“+ Add phone number”**
3. Enter your phone number and click **Save**
4. Enter the verification code sent to your phone
5. Toggle SMS notifications **on/off** as needed

This update enables users to receive critical alerts directly via SMS, increasing reliability and flexibility across deployments.

***

#### SMS Add-On

**New Feature: SMS Credit Purchase (Stripe)**

<figure><img src="../.gitbook/assets/image (1) (1) (1) (1) (1).png" alt=""><figcaption></figcaption></figure>

Kilo now supports purchasing SMS credits directly inside the platform. This allows teams to scale SMS alerting without additional operational overhead and makes usage predictable through a simple balance system.

<figure><img src="../.gitbook/assets/image (3) (1) (1).png" alt=""><figcaption></figcaption></figure>

**SMS Purchase Feature Highlights**

* **Flexible quantity selection** — choose the exact number of SMS messages to purchase
* **Transparent costing** — per-SMS price and total cost displayed before purchase
* **Secure transactions** — payments are processed via Stripe
* **Immediate confirmation** — confirmation modal appears after successful payment
* **Live balance updates** — SMS balance updates in real time

**How to Use**

1. Navigate to **Notifications → SMS Settings**
2. Select the number of SMS credits you want to purchase
3. Review the unit price and total cost
4. Complete payment via Stripe
5. View the confirmation and updated SMS balance

***

#### Subscription & Billing Updates

<figure><img src="../.gitbook/assets/image (1) (1) (1) (1).png" alt=""><figcaption></figcaption></figure>

**Free Subscription Default Plan**

KILO 2.2.0 improves subscription handling so onboarding and plan upgrades are clearer and more predictable.

**Subscription Improvements**

* New users are automatically assigned the **default Free Plan** upon registration
* Free plan details are now visible in the **Billing / Subscription** area
* Users can upgrade from the free plan to a paid subscription at any time
* Upon expiration of a paid subscription, users are automatically downgraded to the free plan
* Feature limitations are applied based on the free plan after downgrade

***

#### Change Organization Settings

**Organization Management Enhancements**

<figure><img src="../.gitbook/assets/image (5) (1).png" alt=""><figcaption></figcaption></figure>

Organization owners now have improved control over organization settings and ownership, making it easier to manage long-running deployments and team transitions.

**New Capabilities**

* **Organization name editing** directly in Organization Settings
* **Ownership transfer** to another user via the organization member list
* **Email invitation workflow** for ownership transfer acceptance
* Ownership transfer invitation expires after **1 week**
* **Re-authentication required** for the new owner during acceptance
* Upon acceptance, the new owner is granted the **Editor role** with full administrative rights
* Organization name and ownership changes must be explicitly **saved** to take effect

***

#### Dashboard Hierarchy

**Enhanced Dashboard Management and Display**

<figure><img src="../.gitbook/assets/image (4) (1) (1).png" alt=""><figcaption></figcaption></figure>

Change Log 2.2.0 introduces a new dashboard structure designed for users managing multiple deployments or operational views.

**Dashboard Improvements**

* Dashboards can now be organized into a **two-level hierarchy** (folder → dashboards)
* Folders are created via the **Settings** icon next to the “Add dashboard” button in the left menu
* Dashboards can be added, deleted, and modified inside the folder structure
* Reordering and restructuring dashboards is possible using the **Edit** button
* Widgets can be placed on any dashboard regardless of its folder location

This update makes it significantly easier to scale dashboard usage and keep operational views organized as deployments grow.

***

#### Minor Changes

**Admin Contacts Information**

* Permissions tooltips now display **admin contact details**, helping users quickly request access or assistance when permissions are required.

</details>

<details>

<summary>Scale Log. Release 2.0.0</summary>

<figure><img src="../.gitbook/assets/Kilo_Scale_Log_Release_2.0.0.jpg" alt=""><figcaption></figcaption></figure>

#### Major Changes

**Custom Dashboards**

* Added the ability for users to create custom dashboards for personalized data monitoring, overview of multiple devices and parameters on one dashboard.

**Users can now:**

* Add a new dashboard.
* Delete dashboard when no longer needed.
* Add widgets to dashboards.
* Added widgets can be from different devices.
* Widgets are now draggable and customizeable.

<figure><img src="../.gitbook/assets/wid2.gif" alt=""><figcaption></figcaption></figure>

**Collapsible Menu**

* Added a collapsible menu that can be reduced to a narrow strip with icons.
* Users can expand or collapse the menu using the hover arrow, freeing up more screen space for main content or custom dashboards.

<figure><img src="../.gitbook/assets/wid.gif" alt=""><figcaption></figcaption></figure>

**Device and Gateway Photo Placeholder & Direct Upload**

* Added a placeholder image for devices with no photos to indicate that a photo can be uploaded.
* Users can now upload photos directly from the device or gateway page without navigating to settings.
* Upload options available via avatar, dropdown menu, or settings.

<figure><img src="../.gitbook/assets/placeholder.png" alt=""><figcaption></figcaption></figure>

#### Minor Changes

**Rule Inactive Status Email Fix**

* Fixed an issue where notifications continued to be sent after a rule was set to inactive.
* Inactive rules now correctly stop email notifications and mark notifications as resolved.

**Rule Deletion Email Fix**

* Fixed an issue where notifications continued to be sent after a rule was deleted.

**GPS Tracker URL Fix**

* The device URL now correctly links to the production environment.

**Widget Pinning Fix**

* Fixed an issue where widgets could not be pinned on device pages

**Page Access Restriction for Empty Subscriptions**

* Frontend now disables access to pages if the user has no active subscription or the subscription/data API returns empty.
* Prevents users from interacting with features that require a valid subscription.

**Non-LoRa Device Creation Fix**

* Fixed an issue where users could not add non-LoRa devices if isEnabledDevicePhoto was disabled.
* Users can now add non-LoRa devices regardless of the device photo setting.

</details>

<details>

<summary>Scale Log. Release 1.0.0</summary>

<figure><img src="../.gitbook/assets/Scale_Log_Release_1.0.0.jpg" alt=""><figcaption></figcaption></figure>

### Released features

**Device & Gateway Photo Uploads**

<figure><img src="../.gitbook/assets/Screenshot 2025-10-06 at 18.15.24.png" alt=""><figcaption></figcaption></figure>

* Users can now upload up to 3 photos for devices and gateways (during creation or from the device/gateway page).
* Uploaded photos are visible on the device page and when creating rules.
* Added upload button with “+” icon and ability to view all photos in expanded info.
* Photos can be deleted in settings (delete icon on hover, always visible on mobile).
* Improved UX: entire device/gateway card can now be expanded or collapsed with a click.

### Minor Changes

**Notification Icon Display Fix**

* Fixed an issue where the Notification icon was not fully displayed when a user had more than 10 notifications.
* The icon now displays correctly regardless of the number of notifications.

**Gateway Submission Fix**

<figure><img src="../.gitbook/assets/img.png" alt=""><figcaption></figcaption></figure>

* Gateway submission now works correctly without server-side access errors.

**Error Message Fix**

* Fixed an incorrect error message when adding gateways.

</details>
