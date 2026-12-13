---
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/privacy.md
title: Privacy Policy
hash: CqSeN8KrG+tuJoV26x0wRRwiiWIDk2Zyu5QbGowbmR4=
---
# Privacy Policy

## Data protection

The operators of this website take the protection of your personal data very seriously. We treat your personal data confidentially and in accordance with the statutory data protection regulations and this privacy policy.

The use of our website is generally possible without providing personal data. Insofar as personal data (e.g., name, address, or email addresses) is collected on our site, this is always done on a voluntary basis, where possible. This data will not be passed on to third parties without your explicit consent.

Please note that data transmission over the internet (e.g., when communicating via email) can have security vulnerabilities. Complete protection of data against access by third parties is not possible.

## Information, deletion, blocking

You have the right to request information, free of charge, about your stored personal data, its origin and recipients, and the purpose of the data processing, as well as the right to rectification, blocking, or erasure of this data. For this purpose, and for any further questions regarding personal data, you can contact us at any time at the address provided in the legal notice.

## Cookies

These websites sometimes use so-called cookies. Cookies do not harm your computer and do not contain viruses. Cookies serve to make our website more user-friendly, effective, and secure. Cookies are small text files that are stored on your computer and saved by your browser.

Most of the cookies we use are so-called "session cookies." They are automatically deleted after your visit ends. Other cookies remain stored on your device until you delete them. These cookies allow us to recognize your browser on your next visit.

You can configure your browser to notify you when cookies are set and to allow cookies only in individual cases, to accept cookies in certain cases or to generally reject them, and to automatically delete cookies when you close your browser. Disabling cookies may limit the functionality of this website.

## Server log files

The website provider automatically collects and stores information in so-called server log files, which your browser automatically transmits to us. This information includes:

- Browser type/browser version
- Operating system used
- Referrer URL
- Hostname of the accessing computer
- Time of server request
- This data cannot be linked to specific individuals. This data will not be combined with other data sources. We reserve the right to review this data subsequently if we become aware of concrete indications of unlawful use.

## Contact form

If you send us inquiries via the contact form, your information from the inquiry form, including the contact details you provided, will be stored by us for the purpose of processing the inquiry and in case of follow-up questions. We will not share this data without your consent.

## Analysis functions

We use [Google Analytics](https://policies.google.com/terms) and [Facebook Pixel](https://www.facebook.com/business/m/privacy-and-data) . Payment is processed via [PayPal](https://www.paypal.com/webapps/mpp/ua/privacy-full) .

Please refer to the respective websites for the privacy policy.

## ioBroker Visu Android and iOS App

1. Data collection: The ioBroker Visu App does not collect any data from its users.
2. Data transfer with an ioBroker Pro account: Should you choose to use an ioBroker Pro account in conjunction with the ioBroker Visu app, all data transfers are subject to strict security measures. It is important to emphasize that under these circumstances, data transferred is neither stored nor retained by ioBroker Cloud. Instead, it is processed exclusively by ioBroker Cloud to enable seamless communication with your local ioBroker instance and to ensure the integrity of your privacy.
3. No data transfer without an ioBroker Pro account: No data transfer will take place without an ioBroker Pro account linked to your app.

We continuously review and improve our data protection practices to maintain the highest standards and comply with regulatory obligations.

By using the ioBroker Visu App, you implicitly agree to the collection and use of your information in accordance with this privacy policy.

## ioBroker BackItUp Google Drive App

We confirm that the ioBroker BackItUp Google Drive app is used exclusively to provide a backup function for ioBroker.

We do not use data obtained through Google Workspace APIs to develop, improve, or train general artificial intelligence (AI) or machine learning (ML) models.

All data retrieved via Google Workspace APIs is handled strictly in accordance with Google's API policies and used solely to provide the intended services to our users.

We do not store any data or access tokens from the ioBroker BackItUp Google Drive app. Access to Google Drive is only possible with the `ioBroker.backitup` Adapters and access tokens stored in YOUR ioBroker instance are possible.

If you wish to revoke access, simply delete the access token in the settings of the `ioBroker.backitup` -instance and revoke third-party access in your [Google account.](https://myaccount.google.com/u/2/connections?continue=https%3A%2F%2Fmyaccount.google.com%2Fu%2F2%2Fsecurity)

## ioBroker Screensaver: Google Photos

The adapter `ioBroker.screensaver` Google Photos can display photos from Google Photos as picture frames and screensavers (Google Photos Ambient API). The [Google Photos privacy policy](/policy/google-photos) describes what data it uses for this, where and for how long it is stored, and how you can revoke access.

## ioBroker for ChatGPT (Remote MCP)

The "ioBroker" plugin for ChatGPT connects ChatGPT via our service mcp.iobroker.in with your own ioBroker installation. The service runs on Amazon Web Services (AWS) in the EU and only forwards requests. The contents of requests and responses, such as device states, measured values or switching commands, are not stored.

Only the data required for sign-in (OAuth) is stored:

- **Sign-in:** You sign in with your ioBroker.pro account. Your password is only passed on to the sign-in service Amazon Cognito. It is not stored and not transmitted to ChatGPT.
- **Sign-in process:** The sign-in request is stored for at most 10 minutes, the authorization code for at most 60 seconds. After that, both are deleted automatically.
- **Tokens:** ChatGPT receives an access token that is valid for 1 hour, and a refresh token that is valid for 30 days. The access token is not stored anywhere. The refresh token is managed by Amazon Cognito; after 30 days it loses its validity.
- **Registered applications:** The name and the redirect address of the application, for example ChatGPT, are stored. These entries contain no personal data.
- **Logs:** Sign-in attempts with e-mail address and result, as well as errors during forwarding, are logged and automatically deleted after 3 days. Passwords, tokens and request contents are not logged.

### No use beyond the plugin

- **Purpose:** We process the data mentioned above exclusively to sign you in and to forward ChatGPT's requests to your ioBroker.
- **No tracking:** The sign-in page sets no cookies and contains no analytics or tracking tools.
- **No advertising, no profiling, no sale:** We do not use the data for advertising, do not create user profiles and do not sell data.
- **No AI training:** We do not use the data to train AI models.
- **Disclosure:** The data is only passed on to Amazon Web Services (AWS) as a processor for operating the service (hosting and sign-in). No other disclosure to third parties takes place.
- **ChatGPT:** Only the responses to the requests that ChatGPT makes to your ioBroker on your behalf are sent to ChatGPT. What OpenAI does with your chats and these responses is governed by the [OpenAI privacy policy](https://openai.com/policies/privacy-policy).
- **Your installation:** Data in your ioBroker, such as histories and logs, remains in your installation. You determine how long it is stored there and which actions ChatGPT may perform (in the history adapter and in the MCP adapter, respectively).
- **Disconnecting:** Remove the plugin in ChatGPT or switch off Remote in the ioBroker.iot adapter. After that, no requests are forwarded to your ioBroker anymore.