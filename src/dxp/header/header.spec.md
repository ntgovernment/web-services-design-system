---
name: header
displayName: Header
namespace: ntg
description: Top site header with configurable logo image/text, editor-selected navigation links, and a search form.
_specVersion: 1
version: 1.1.1
type: edge
mainFunction: main
icon:
  id: web
  color: { type: enum, value: blue }
_specStatus: draft
functions:
  - name: main
    entry: main.js
    output:
      responseType: html
    input:
      - key: variant
        type: string
        format: null
        required: true
        default: nt-gov-au
        title: Variant
        description: Header layout variant. Allowed values are nt-gov-au and agency-internet.
      - key: logoSource
        type: string
        format: matrix-asset-uri
        required: false
        default: ""
        title: Logo image asset
        description: Optional Squiz image asset URI for the brand mark.
      - key: logoLink
        type: SquizLink
        format: null
        required: false
        default:
          text: NT Government
          url: https://nt.gov.au
        title: Logo link
        description: Link target for the logo. Pick a standard/content page or provide an external URL.
      - key: agencyName
        type: string
        format: null
        required: false
        default: ""
        title: Agency name
        description: Agency title shown for the agency-internet variant.
      - key: agencyHref
        type: SquizLink
        format: null
        required: false
        default:
          text: Agency
          url: https://nt.gov.au
        title: Agency URL
        description: Link for the agency or site title.
      - key: links
        type: array
        format: null
        required: false
        default:
          - label: Find online services
            link:
              text: Find online services
              url: https://nt.gov.au/services
          - label: Contacts
            link:
              text: Contacts
              url: https://nt.gov.au/contacts
        title: Header links
        description: Navigation links shown between the logo and search field. Each link has a target and editable name.
      - key: searchPlaceholder
        type: string
        format: null
        required: false
        default: Search
        title: Search placeholder
        description: Placeholder text inside the search input.
      - key: searchAction
        type: string
        format: null
        required: false
        default: /search
        title: Search action URL
        description: Form action URL for submitted searches.
      - key: searchQueryParam
        type: string
        format: null
        required: false
        default: q
        title: Search query parameter
        description: Query parameter name used by the search input.
previews:
  nt-gov-au:
    functionData:
      main:
        wrapper:
          path: previews/wrapper.html
        inputData:
          type: file
          path: previews/nt-gov-au.data.json
  agency-internet:
    functionData:
      main:
        wrapper:
          path: previews/wrapper.html
        inputData:
          type: file
          path: previews/agency-internet.data.json
_specAssumptions:
  - Logo source is selected via Matrix image assets and resolved via info.fns.resolveUri.
  - Logo and header link destinations support Squiz links and external URLs.
---

# Header

## Purpose

Reusable top navigation header for NTG pages with:

- variant-based NTG brand treatment
- curated utility links
- compact search form

## Notes

- The component uses a small client script for the nt-gov-au responsive search and menu toggles.
- Search submits via GET using the configured action and query parameter.
