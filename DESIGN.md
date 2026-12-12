---
name: Apache Johnzon
description: A light documentation site for Java developers using Johnzon.
colors:
  page: "#ffffff"
  background: "#eff6ff"
  night: "#071b32"
  java: "#ffac68"
  json: "#56cdfd"
  ink: "#0b1c38"
  body: "#374b66"
  johnzon: "#0080b5"
  action: "#0063d8"
  border: "#dce5ef"
typography:
  display:
    fontFamily: "DM Sans, Open Sans, sans-serif"
    fontWeight: 680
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

The original Johnzon logo links to the homepage from every page. Display
`static/img/johnzon_logo.png` on white at its natural aspect ratio. The two line patterns on
the homepage echo the copper and blue of the wordmark. Keep the middle of
the drawing clear so the heading and actions remain legible.

Use DM Sans for headings, navigation and buttons. Body copy uses Open Sans at 16px with a 1.65 line height. Use the system
monospace stack for code and artifact coordinates. The CSS variables in
`assets/css/main.css` define the palette and page gutters.

## Homepage

Show a Java class and its JSON representation together. The switches change
the JSON and the complete Java example. Keep the model visible as a point
of comparison. On narrow screens the JSON follows the class.

Keep the installation instructions, module list and compatibility table
within reach of the chapter links. Changing the API should preserve the
selected build format. The copy button acts on the visible example.

List modules in documentation order. Give each a one-sentence description
of the task it handles. Keep version compatibility in the shared table so
the homepage and getting started guide agree.

## Documentation

On wide screens, place the module list to the left of the article and the
section links to the right. The current section follows the reader as they scroll. On small screens, put the module
links in the documentation menu. Code and wide tables scroll within their
own containers. Place copy controls outside the code so they never cover it.

Start with a working example or a concrete choice. Use the same names in
related examples so readers can follow a value from Java to JSON and back.
Check configuration names and defaults against the release tag in the
Johnzon repository. When behavior changed, name the affected versions.

## Checks

Build with a root URL and a project subpath. Check keyboard navigation,
search by heading and property, both API choices, all three example formats and clipboard fallback.
Check the phone layout at 320px and verify that long properties, Maven
coordinates and download filenames remain accessible.
