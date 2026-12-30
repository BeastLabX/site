# BeastLabX direct APK releases

The public website lists apps using assets/downloads.json. No APKs are included in this source repository.

## One-time setup
Create the public repository BeastLabX/downloads (no application source or signing keys). Use GitHub Releases to attach the signed APKs.

## Publishing a release
1. Build the signed release APK using the correct permanent package name and signing key; increase versionCode for updates. Keep signing material private.
2. Test install and update, check Android compatibility and applicable developer verification, and scan the exact APK with VirusTotal. Do not upload private builds or secrets.
3. Add app-specific privacy and terms HTML files to the website. Check that the policy matches the actual app and any advertising or cloud services.
4. Publish a GitHub release with a unique tag (e.g. black-and-white-v1.0.0) and attach the APK with a simple filename. Do not overwrite an existing released APK.
5. Update the app entry in assets/downloads.json: set signed to true, minAndroid (e.g. "8.0"), privacy and terms relative page paths, and optionally icon. Add the newest release at the start of releases, using the exact GitHub tag and asset filename. Keep the three previous releases in the list. Remove any unsafe or withdrawn version immediately.
6. Verify the page, download link, security report and installation. The website fetches per-version download counts and actual file size from GitHub; when unavailable it shows "Unavailable" for counts and uses the configured file size.

Release object example (illustrative only; do not publish this):
```json
{"tag":"example-v1.0.0","asset":"example-1.0.0.apk","version":"1.0.0","date":"2026-12-17","sizeBytes":25000000,"virusTotal":"https://www.virustotal.com/gui/file/REPLACE_WITH_REAL_REPORT","notes":["Initial release"]}
```

Status: official, beta, prototype. Ads: none, ads, rewarded. All currently free. The catalogue hides active download buttons until signed, compatible, legal and scan metadata are configured. This is a metadata check, not a cryptographic verification or a substitute for manual release checks. No app is uploaded or published automatically.

In-app update alerts are separate application development work.
