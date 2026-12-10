# Changelog

All notable changes to this project are recorded here.

## 2026-12-10

### Added

- API guard helpers with streamed body limits, IP rate limits, and display-name
  sanitization.
- Browser hardening headers, private API cache controls, and safer external links.
- CI, CodeQL, Dependabot, and a vulnerability disclosure policy.
- Global search for lessons, quizzes, and student pages, including result filters.
- Learning achievements, next-lesson recommendations, quick weekly goals, and
  certificate sharing actions.
- Quiz timer, answer progress, and resumable in-progress quiz drafts.
- Lesson note download and clear actions, plus sidebar saved-lesson filtering.
- SEO metadata for tutorial and quiz pages, breadcrumb structured data, and
  certificate print/proof details.
- API health endpoint and request IDs in rate-limit responses.
- Contributor guide, code of conduct, editor configuration, and Node version pin.

### Changed

- Replaced React Icons with Lucide and a local GitHub icon.
- Improved offline cache validation, navigation timeouts, and service worker
  update handling.
- Improved accessibility for search, quizzes, navigation, notes, and forms.
- Hardened certificate issuance form validation and error announcements.

### Security

- Removed the previously exposed environment file from tracked history.
- Confirmed only placeholder values remain in `.env.example`.
- Documented secret rotation and private vulnerability reporting.
