---
description: "Open the Solutions tab, read every card, and preview a live dashboard, devices, rules, and alarms before you install a Kilo solution."
---

# How do I browse and preview solutions?

A solution is a complete answer to one problem. Before you install anything, Kilo lets you walk through it: you see what it contains, you watch its dashboard with live data, and you read the explanation that comes with it. This guide shows each screen in the order you meet it.

## How do I open the Solutions tab?

You usually don't have to open it: when you sign in, Kilo starts on the Solutions tab. To come back to it from anywhere:

1. In the left sidebar, select **Applications**.
2. The page **Applications and solutions** opens on the **Solutions** tab, the first of its two tabs, **Solutions** and **My applications**.

The tab opens with a heading, **Solutions**, and a short introduction:

> Solutions are ready-made templates we've prepared for you. They make it easy to get started, show you what the platform can do, and keep the installation simple. Each one solves a specific problem, such as water leaks, parking or energy use.
>
> You don't have to learn the platform first. Pick a solution, click install, and everything is set up for you: dashboards, rules, alerts and sample devices with live data.
>
> When you're ready to go live, just buy the real devices and ask our AI to swap the sample ones for yours. Because most of the sensors are wireless, no remodeling or wiring is needed, and practically anybody can install them on the property to fix a particular problem. That's it, your solution is up and running.

The sample devices are emulator devices: they send sample readings, so the dashboard is live the moment you install, with no hardware required. Installed solutions land on the **My applications** tab, where you swap the emulator devices for real ones (LoRaWAN, MIOTY, MQTT, or Traccar) to go live.

<figure><img src="../../.gitbook/assets/kilo-solutions-catalog.jpg" alt="The Solutions tab with the introduction text and the Building Monitoring solution card, with its description, counters and a Preview button"><figcaption><p>Example solution cards on the Solutions tab.</p></figcaption></figure>

## What is on a solution card?

Every card has the same parts, so you can compare solutions at a glance:

* **Photo.** The picture chosen for the solution.
* **Name and description.** The name is the problem or setting the solution addresses. The description is a one-line summary of the use case. Web addresses in a description that start with `http://` or `https://` are clickable and open in a new tab, here, in the preview, on the install screen and on your installed application.
* **Four counters.** **Virtual devices**, **rules**, **widgets**, and **alarms**. They tell you how big the install will be before you open anything. (The card calls them virtual devices; this guide calls them emulator devices.)
* **Preview.** The button at the bottom of the card. It opens the solution without installing anything.

If no solutions are available yet, the tab says **No solutions have been published yet**. If the catalog cannot be loaded, you see **Couldn't load the solution catalog**.

## How do I preview a solution?

Select **Preview** on a card. The preview page has a header and two tabs.

The header contains a back arrow (it returns you to the catalog), the solution name with its description, and a **Use this solution** button on the right. That button continues to [the install screen](installing-a-solution.md); previewing never creates anything.

### What does the Dashboard tab show?

**Dashboard** is the first tab. It shows the solution's ready-made dashboard with live data. This is not a screenshot: the emulator devices are running, so the gauges move and the charts draw.

<figure><img src="../../.gitbook/assets/kilo-solutions-preview-dashboard.jpg" alt="The Building Monitoring preview on the Dashboard tab with an Indoor CO2 gauge, an Air Quality Trend chart, a Site Devices card, and a text widget naming a motion monitoring rule"><figcaption><p>The Dashboard tab of the Building Monitoring preview, with live values from a virtual device.</p></figcaption></figure>

Some solutions use the [Digital Building Twin](../dashboards/adding-widgets/digital-building-twin/README.md), a 3D model of your building with live readings placed on it. This smart-office preview is a 3D floor plan with live labels placed on the rooms, and a small set of arrows in the lower-right corner of the view lets you move around the plan.

<figure><img src="../../.gitbook/assets/kilo-solutions-preview-3d-office.jpg" alt="The IP500 demo Smart Office preview showing a 3D office floor plan with colored rooms and labels such as air_temperature and door_open"><figcaption><p>A solution can include a 3D floor plan with live readings. In this demo, some labels have values and others show a dash until their device reports.</p></figcaption></figure>

### What does the Content tab show?

**Content** explains the solution in words and lists every part of it. Read it from top to bottom:

* **About.** A card with the solution name and its explanatory text. It has two columns: **Who it's for** and **How it works right now**.
* **Virtual devices.** Each device with its name, an optional model, and an **Emulator** badge that shows it sends sample readings.
* **Rules.** The rules the solution sets up, with a one-line explanation of each.
* **Alarms.** The notifications, each with a severity label such as **Critical** or **Low**.
* **Emulator.** A card that explains how the sample devices work and how to swap to real ones later.

<figure><img src="../../.gitbook/assets/kilo-solutions-preview-content.jpg" alt="The Content tab of the Building Monitoring preview with an About card, two virtual devices with Emulator badges, a Rules card, an Alarms card, and an Emulator card"><figcaption><p>The Content tab of the Building Monitoring preview. A solution normally includes an About text that explains it.</p></figcaption></figure>

A solution normally includes an About text. Here is a smart-office demo that includes an installation checklist in **How it works right now**:

<figure><img src="../../.gitbook/assets/kilo-solutions-preview-ip500-content.jpg" alt="The Content tab of the IP500 demo Smart Office preview with About, Who it's for, and an installation checklist, followed by five virtual devices, one rule, and one critical alarm"><figcaption><p>A solution with filled-in About text and a mounting checklist for each real sensor.</p></figcaption></figure>

That checklist covers where to mount each real sensor and how to connect it. Read it before you swap anything to real hardware.

## What if the preview does not load?

* **Preview is unavailable right now.** The preview could not be loaded. Try again in a moment.
* **This solution has no dashboards to preview.** This solution does not include a dashboard. The Content tab still works.
* **Solution not found.** The solution may have been withdrawn from the catalog since you opened it. Go back to the catalog and pick another one.

When you are happy with what you see, select **Use this solution** and continue with [How do I install a solution?](installing-a-solution.md)
