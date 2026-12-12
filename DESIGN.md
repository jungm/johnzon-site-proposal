---
name: Apache Johnzon
description: A light documentation site for Java developers using Johnzon.
colors:
  page: "#ffffff"
  background: "#f4f9fc"
  ink: "#0c2346"
  body: "#374c66"
  johnzon: "#0080b5"
  action: "#006fa3"
  border: "#d7e2ee"
typography:
  display:
    fontFamily: "Open Sans, Helvetica, Arial, sans-serif"
    fontWeight: 700
  body:
    fontFamily: "Open Sans, Helvetica, Arial, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.65
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, Liberation Mono, monospace"
    fontSize: "0.875rem"
---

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

## Identity

Keep the original Johnzon logo on the homepage. Use `static/img/johnzon_logo.png`
at its natural aspect ratio on white. The header pairs the Apache feather with
the project name so it remains legible at navigation size.

Use Johnzon blue for the name and a darker blue for links and primary actions.
Body copy uses Open Sans at 16px with a 1.65 line height. Use the system
monospace stack for code and artifact coordinates. The CSS variables in
`assets/css/main.css` define the palette and page gutters.

## Homepage

Give readers the supported specification versions and direct links to setup
and downloads. Show the API choice beside the build example on wide screens
and above it on phones. Changing the API should preserve the selected format.
The copy button always acts on the visible example.

List modules in documentation order. Give each a one-sentence description
of the task it handles. Keep version compatibility in the shared table so
the homepage and getting started guide agree.

## Documentation

Keep the sidebar visible on wide screens. On small screens, put the module
links in the documentation menu. Code and wide tables scroll within their
own containers. Place copy controls outside the code so they never cover it.

Start with a working example or a concrete choice. Use the same names in
related examples so readers can follow a value from Java to JSON and back.
Check configuration names and defaults against the release tag in the
Johnzon repository. When behavior changed, name the affected versions.

## Checks

Build with a root URL and a project subpath. Check keyboard navigation,
both API choices, all three example formats and clipboard fallback.
Check the phone layout at 320px and verify that long properties, Maven
coordinates and download filenames remain accessible.
