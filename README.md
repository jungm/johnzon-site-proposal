<!--
  Licensed to the Apache Software Foundation (ASF) under one
  or more contributor license agreements.  See the NOTICE file
  distributed with this work for additional information
  regarding copyright ownership.  The ASF licenses this file
  to you under the Apache License, Version 2.0 (the
  "License"); you may not use this file except in compliance
  with the License.  You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

  Unless required by applicable law or agreed to in writing,
  software distributed under the License is distributed on an
  "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
  KIND, either express or implied.  See the License for the
  specific language governing permissions and limitations
  under the License.
-->
# Apache Johnzon website

Source of the [johnzon.apache.org](https://johnzon.apache.org/) website, built with
[Hugo](https://gohugo.io/). It replaces the former maven-site-plugin generated site.

## Editing content

All pages are Markdown under `content/`:

| Path | Page |
|------|------|
| `content/docs/*.md` | Module documentation (weight orders the sidebar) |
| `content/download.md` | Releases, signatures, API coordinates |
| `content/community.md` | Mailing lists, issues, source |
| `content/security.md` | Vulnerability reporting |

The current release version shown across the site (hero, quickstart, copy buttons) is a
single value: `params.version` in `hugo.toml`. Bump it there on release.

The home page layout is `layouts/home.html`; shared chrome lives in
`layouts/_partials/` and design tokens in `assets/css/main.css`.

## Building

```console
hugo server    # live preview at http://localhost:1313/
hugo build     # static output in public/
```

Any recent Hugo (standard edition) works; no other toolchain is required.

## Javadoc

`./build-apidocs.sh` checks out the release tag matching `params.version` from
`hugo.toml`, runs `mvn javadoc:aggregate` on it and copies the result to
`static/apidocs/` (gitignored). Hugo then publishes it as `/apidocs/`.

## Publishing

The generated `public/` directory is what gets published. Run `./build-apidocs.sh` before
publishing so `/apidocs/` is part of the output.

## Licensing

The site itself is licensed under the Apache License, Version 2.0 (see `LICENSE`).
The bundled JetBrains Mono and Literata webfonts are distributed in binary form
under the SIL Open Font License 1.1, a Category B license under the
[ASF third-party license policy](https://www.apache.org/legal/resolved.html);
their license texts are in `licenses/`.
