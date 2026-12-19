---
title: Managing team members
description: Each team member's page -- profile, role, owner status, whether they see patients, their clinics and security -- and how to deactivate someone who leaves.
collection: team-roles
order: 2
---

**Settings › Clinic › Team** lists everyone on the team. Each row shows the name, **Owner** if they are one, their role, whether they **see patients** or **do not see patients**, whether they are on **online booking**, whether they follow the **clinic's hours** or have **their own hours**, and a warning dot **No two-factor** if they haven't set it up. Click a person to open their page.

You need the **Team** permission. Some things only an owner can do; each is marked.

> **Good to know:** the page **saves itself**. There is no save button: every change is saved the moment you make it, and **Saved** appears beside the field.

## Searching and filtering the list

Above the list you can **Search by name** and filter by **All**, **See patients** or **No two-factor**. If your plan has a limit, the **Seats used** bar shows how many practitioner seats you use (staff who don't see patients take no seat) and offers **Add seats**. To invite someone new, see [Inviting your team](/articles/team-roles/inviting-your-team).

## The page: two tabs

A person's page has two tabs, **Profile and access** and **Schedule**. In the header, an owner also sees **Staff file**, and the **⋯** menu (**More actions**) holds **Mark as away**, **Send a password reset email** and **Deactivate**.

## Profile and access

::help-video{clip="team--change-role" caption="Changing a person's role from their page"}
::

**Profile**: the **Photo**, the **Name** (shown in the calendar, on online booking and in appointment messages) and the **Colour in the calendar** (click **Change**). The **Email** is shown but isn't changed here: only that person can change it, from their account.

**Access**:

- **Role**: choose it from the list. The arrow **See its permissions** takes you to the role. You can't change your own role: someone else with the **Team** permission has to. See [Roles and permissions](/articles/team-roles/roles-and-permissions).
- **Owner**: see below.
- **Two-step verification**: **Set up** or **Not set up**. If they've lost their phone, click **Reset** and confirm.
- **Last signed in**.

## Making someone an owner

Owners can do everything whatever their role: they also manage the subscription and name other owners. There can be several, and there is always at least one. Only an owner can change this.

::help-video{clip="team--make-owner" caption="Making a colleague an owner"}
::

1. Under **Access**, switch on **Owner**.
2. Confirm with **Make owner**. That person will be able to do everything, including the subscription, billing and removing you as an owner.

To undo it, switch **Owner** off and confirm with **Remove**: they keep their role and its permissions but no longer manage the subscription and owners.

## Schedule: whether they see patients

The **Schedule** tab (it also opens with `#agenda` at the end of the page's address) has four blocks:

- **On the calendar**: **Sees patients** (they appear in the calendar and take a practitioner seat; front desk and admin don't), **Bookable online** (patients can choose them on your booking page), **Clinics** (which ones they work at, at least one) and **First visit at the end of another visit** (**Never**, or the **last 5, 10, 15, 20 or 30 min** of another visit, to fit in first visits).
- **Their hours**: **The location's** or **Own**. See [A practitioner's working hours](/articles/team-roles/practitioner-working-hours). For someone who doesn't see patients you'll see **Their shift** (**No shift** / **Set their shift**) instead: the planned schedule their clocking is compared with in [Working time](/articles/team-roles/working-time-log).
- **Days with different hours**: a single day with other hours (**Add a day**).
- **Their own durations and prices**: if an appointment type lasts or costs something different with this person; they're edited on each type, under **By practitioner** (**Edit in Appointment types**). See [Appointment types and services](/articles/settings/appointment-types-and-services).

If there are no seats left when you switch on **Sees patients**, it says so and you can **Add seats**.

## Absences

Sick leave, holidays or training are recorded with **Mark as away**, in the page's **⋯** menu. [Team absences](/articles/team-roles/absences) explains it.

## Forgotten password

In the **⋯** menu, **Send a password reset email** sends them an email to create a new one; their current password keeps working until then. For your own password, see [Your account](/articles/getting-started/account-settings).

> **Good to know:** only an owner can reset another owner's two-step verification.

## Deactivating someone who leaves

::help-video{clip="team--deactivate" caption="Deactivating a practitioner and passing their appointments to a colleague"}
::

When someone stops working at the clinic, deactivate them. They can't sign in, leave the calendar and free their seat; everything they did (appointments, notes, payments) stays under their name.

1. In the **⋯** menu on their page, choose **Deactivate**.
2. If they have future appointments, the dialog says how many. Under **Pass their appointments to**, choose who will see them, or **Nobody — I will move them myself** to move them one by one.
3. Click **Deactivate**. Their session closes immediately.

In **Settings › Clinic › Team** they appear under **Deactivated**, with the date. To bring them back, click **Reactivate**.

> **Good to know:** reactivating a practitioner needs a free seat on your plan. While deactivated, they can't be booked online.

> **Good to know:** you can't deactivate yourself. Only an owner can deactivate another owner. Anyone who wants to remove their own access can do it from their account (**Delete my access**).

## Requiring two-step verification for everyone

At the bottom of the **Team** page, under **Security**, the **Require two-factor authentication** switch makes it compulsory for everyone. See [Two-step verification](/articles/security-privacy/two-factor-login).
