# Decisions

| Choice | Weighed | Picked | Why | Cost |
|---|---|---|---|---|
| Second repository (web decision 10) | Android folder in the web repo; its own repo | Its own repo, web app as a submodule | Asked for, and one lesson engine | A new web version has to be pulled in |
| How to build it | Capacitor; native Kotlin | Capacitor | Asked for a quick build | Feels less smooth than native on cheap phones |
| App id | `dev.nishantthapa.n5` | From the owner's domain | Can change until the first Play release, not after | None yet |
| Service worker | Keep; drop | Drop | It would serve old files after an app update | None: the files are on the phone |
| Where the APK is built | Claude's workspace; GitHub | GitHub | The workspace cannot reach Google's Android downloads | A build takes a few minutes |

## Owner's prompts

- 26 December: "i have made the repo public now so we may get more github actions also start working on mobile app"
