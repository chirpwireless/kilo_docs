---
description: "Sign in to Kilo with email and password, Google or Apple; link Google or Apple to an existing account, recover a password, understand the attempt limit and sign out."
---

# How Do I Sign In to Kilo?

Your Kilo account is one personal login that works in every organization you belong to. An organization is the shared workspace of one company or team, with its own devices, dashboards and members. You can sign in with your email address and password, or with your Google or Apple account.

People use Kilo to switch real equipment, such as valves, heaters and locks, so a Kilo account is worth protecting. Attackers increasingly use automated tools, often driven by AI, that try thousands of passwords an hour and test which email addresses have an account. Kilo's sign-in rules are designed against exactly that, and you may notice some of them. This page covers signing in, linking Google or Apple to an account you already have, what happens after too many wrong passwords, recovering a forgotten password and signing out.

## How Do I Sign In With My Email and Password?

1. Open **app.kiloiot.io**. If you are not signed in, Kilo takes you to its sign-in page.
2. Enter your address in **Enter your email** and your password in **Enter your password**.
3. Click **Continue**.

Kilo opens on **Applications → Solutions**, or on the page you were trying to open before signing in.

If the email or the password is wrong, the page shows **"Incorrect email or password."** The message is the same in both cases, so the page never reveals whether an account exists for an address.

## How Do I Sign In With Google or Apple?

1. On the sign-in page, click **Sign in with Google** or **Sign in with Apple**.
2. Choose your Google or Apple account and approve the request on the provider's page.
3. You return to Kilo, signed in.

Kilo accepts a Google or Apple account only when the provider has verified its email address. That way someone who doesn't control your inbox can't use a Google or Apple account with your address to get into Kilo. If no Kilo account uses that email yet, Kilo creates one for you.

## How Do I Link Google or Apple to My Existing Account?

If you already have a Kilo account with an email and password, and you click **Sign in with Google** or **Sign in with Apple** with the same email address, Kilo asks you to prove that the existing account is yours before linking it:

1. The page shows **An account with this email exists**, followed by "Enter its password to link Google." (or Apple).
2. Type your current Kilo password in **Enter your password**.
3. Click **Link Google** or **Link Apple**.

From then on you can sign in either way. If you don't remember the password, click **Forgot password** on the same screen, reset it, and start the Google or Apple sign-in again.

Wrong passwords on this screen count toward the same attempt limit as normal sign-in.

### What Do the Google and Apple Sign-In Messages Mean?

| Message | What to do |
|---|---|
| Too many attempts. Try again in {n} minute(s). | Wait the time shown, or [reset your password](#how-do-i-reset-a-forgotten-password). |
| An account with this email already exists. Sign in with its password instead. | Sign in with your email and password. |
| Wrong password, or the account could not be linked. Check the password and try again. | Retype your Kilo password, or reset it. |
| Google sign-in was cancelled or refused. Go back to sign in and try again. | Click **Back to sign in** and start again, approving the request on the provider's page. |
| Google could not be used for this account. Go back to sign in and try again, or contact support. | Make sure the Google or Apple account has a verified email address, then try again or contact support. |
| Your Google account is now linked, but signing in did not finish. Sign in with Google again to continue. | Click **Sign in with Google** once more. The link is already saved. |

The same messages appear with "Apple" for Apple sign-in.

## What Happens After Too Many Wrong Passwords?

Kilo limits password guessing on every account, so an automated tool that tries one password after another gets nowhere:

- **After a few wrong passwords in the same browser tab**, a notice appears above the form suggesting that you change your password through password recovery, with the buttons **Password recovery** and **Dismiss**.
- **After 5 wrong passwords on one account within 15 minutes**, Kilo stops accepting passwords for that account for the rest of the 15-minute window, even if the next one is correct. The page shows **"too many attempts, try again later"**.

The limit counts wrong passwords from sign-in, from linking Google or Apple and from **Change password** together, and it cannot be switched off. To get back in, wait 15 minutes and try again, or [reset your password](#how-do-i-reset-a-forgotten-password).

## Why Does Kilo Ask Me to Confirm My Email First?

A new account created with an email and password must confirm its email address before the first sign-in. This proves the address belongs to you, so nobody can open an account in someone else's name. If you try to sign in before confirming, the page shows **"Please confirm your email address first. Open the confirmation link we sent to your inbox, then sign in again."**

1. Open the email from Kilo and click the confirmation link.
2. Return to the sign-in page and sign in again.

Accounts created before Kilo began asking for this confirmation, and accounts created with Google or Apple, are not affected.

## How Do I Create a Kilo Account?

1. On the sign-in page, click **Sign Up**.
2. Click **Sign up with Google** or **Sign up with Apple**, or fill in your email address twice, a password twice, and your first and last name. A password needs at least 8 characters, with a digit, a lowercase letter, an uppercase letter and a special character.
3. Tick "I accept the **Terms of Use** and have read the **Privacy Policy**" and click **Continue**.
4. With email and password, Kilo shows **Confirmation link sent to your email**. Open the link in the email, then sign in. If the email does not arrive, click **Resend email**.

Kilo creates your own organization the first time you sign in. See [How Organizations Start](how-organizations-start.md).

## How Do I Reset a Forgotten Password?

1. On the sign-in page, click **Forgot password**.
2. Enter your address in **Enter your email** and click **Reset password**.
3. Open the email from Kilo and follow the link.
4. Enter the new password in **Enter password** and **Repeat password**, then click **Reset password**.
5. Sign in with the new password.

Resetting your password signs you out of every other session, on every device. (A session is what keeps you signed in on one browser or device.) If someone else knew your old password and was signed in, that ends their access too. Sign in again on your own devices with the new password.

Good to know:

- The reset page gives the same answer for any email address, so it never reveals whether an account exists. If no email arrives, check the address and your spam folder.
- Kilo sends at most 3 reset emails per account within 15 minutes. If you asked several times, use the link in the newest email or wait before asking again.
- If the new password is refused with "This password can't be used. Please choose a different one.", choose another password. If it keeps happening on the reset form, request a new reset link.

To change a password you still know, use [Change password in Profile settings](../settings/profile-settings.md#changing-your-password).

## How Do I Sign Out?

1. Click your name or avatar in the bottom-left corner to open the user menu.
2. Click **Logout**.

Signing out ends your session on Kilo's servers, not only in your browser, so the session cannot be reused afterwards, even by someone who copied it from a shared or borrowed computer. To end your sessions on other devices too, [change your password](../settings/profile-settings.md#changing-your-password).

## Where Can I Learn More?

- [How Organizations Start](how-organizations-start.md) — your first organization and the **Before you start** screen
- [Profile Settings](../settings/profile-settings.md) — change your name, photo and password
- [Accepting Invitations](accepting-invitations.md) — join an organization you were invited to
- [Is Kilo IoT Secure?](../../trust-security-compliance/README.md) — how Kilo protects accounts and data
