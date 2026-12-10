# Postlane for Claude Code

This plugin is one skill. It teaches Claude Code to add Postlane transactional email to an app: welcome mail, email verification, password resets, receipts, and notifications.

It does not start a program on your computer, and it does not read any key or file from your machine. Application code calls `POST https://www.postlane.email/v1/emails` with a key you create at https://www.postlane.email/app/api-keys and keep in your app's own secret store.

```bash
claude plugin marketplace add zwebso/postlane-plugin
claude plugin install postlane@postlane
```

## Examples

- Send a welcome email when a user signs up, using Postlane.
- Add a password reset email with the Reset your password template.
- What DNS records do I need to verify my sending domain?

## Privacy

The plugin stores nothing and sends nothing. See the [Privacy Policy](https://www.postlane.email/privacy) and [Terms of Service](https://www.postlane.email/terms).
