---
title: Roles and permissions
description: What each person on the team can see and do -- the roles QuiroFlow comes with, how to create your own and how to compare them.
collection: team-roles
order: 5
---

A role is a named set of permissions: what someone sees in the menu and in lists, and what they can do with it. Everyone on the team has a role, chosen when you invite them or later from their page in **Settings › Clinic › Team**. Roles are managed in **Settings › Clinic › Roles & Permissions**.

You need the **Roles and permissions** permission (owners always have it).

## The roles QuiroFlow comes with

Every account starts with three:

- **Owner** (**Fixed**): full access. It can't be edited, because full access comes not from the role but from being an owner, which is decided on each person's page. That way nobody locks themselves out by mistake.
- **Practitioner**: sees their own patients: their calendar, their records, their notes and their reports.
- **Front Desk**: runs the diary and the desk: every patient and appointment, charging, the till and the inbox.

**Practitioner** and **Front Desk** are a starting point: you can change their permissions or create new roles. In the list, each role shows the photos of who has it and how many **people** that is; the three built-in ones carry a **Fixed** label.

> **Good to know:** owners can do everything, whatever role they have.

## Creating a role

::help-video{clip="team--new-role" caption="Creating a role from another"}
::

1. Click **New role**.
2. Enter the **Name** (it can't repeat another role's).
3. Under **Start with the permissions of**, choose the closest role to the one you want, or **None** to start with no permissions.
4. Click **Create and edit**. The role opens for you to adjust.

## Editing a role

A role's page **saves itself**: every switch or selector is saved as you change it, with no save button. At the top you see the **Name** and **Description** (shown on the list and when choosing someone's role), how many people have the role, and a note that the role is given from each person's page, in Team. The permissions are on six tabs.

::help-video{clip="team--role-tabs" caption="Going through a role's six permission tabs"}
::

- **What they see**: **Dashboard** (Everything, Only their own or Nothing); **Calendar** (All appointments, Only their own or Nothing); **Read-only calendar** (sees appointments but can't create, move, edit or delete any); **Patients** (All, Only their own or None; "their own" are patients who have an appointment with that person or have them as their usual practitioner); and for reports, **See reports** and **Only their own figures**.
- **Patients**: **Edit patient details**, **Remove patient tags**, **Manage exercises**, **Delete and merge patients**, **Delete appointments** (cancelling an appointment is always allowed) and **Connect AI assistants**.
- **Clinical notes**: **See visit notes**, **See progress**, **Write and edit notes**, **Delete notes**, **Which notes they can edit or delete** (anyone's or only their own), **Documents and files they see**, **Delete documents** and **Delete files**.
- **Money**: **Charge and issue receipts**, **See billing history**, **Record payments and run the till**, **Correct past charges** (**No**, **Same day only** or **Always**) and **Sell and edit bonos and memberships**.
- **Communication**: **Inbox**, **Recalls, waitlist and plan alerts** and **See leads**.
- **Settings**: **Open Settings** and, within it, **Team**, **Roles and permissions**, **Clinic and diary**, **Billing**, **Communication and Growth**, **Data** and **Developer API**. Which Settings page each one opens is in the [Settings map](/articles/settings/settings-overview).

On the built-in roles (**Owner**, **Practitioner**, **Front Desk**) every permission is locked: for a different one, duplicate it.

> **Good to know:** without **Open Settings** nothing in Settings shows, even if other permissions in that group are ticked.

> **Good to know:** what a role doesn't allow doesn't appear in its menu. If someone types the address of a page they can't open, they're sent back to the **Dashboard**.

> **Good to know:** the table for comparing all roles no longer exists. To see how two roles differ, open each and go through its tabs; or duplicate one and change only what's needed.

## Changing your own role

If you edit the role you have yourself, QuiroFlow warns you that what you change applies to you at once. If you take away **Open Settings** or **Roles and permissions**, it asks before going on, because you'd lose access to this page and only an owner or someone else with that permission could give it back.

## Duplicating or deleting a role

In the role's header, the **⋯** menu (**More actions: duplicate or delete**) has two options:

- **Duplicate**: makes a copy with the same permissions for you to adjust.
- **Delete**: if nobody has it, confirm and it's gone. If people (or pending invites) have that role, choose which role they move to and click **Move and delete**. That way nobody is left without permissions.

> **Good to know:** moving people to another role also needs the **Team** permission.
