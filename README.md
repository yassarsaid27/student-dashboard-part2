# Student Dashboard - Part 2

A small dashboard built with plain HTML, CSS and JavaScript. No frameworks. A student dashboard for tasks, themes, and shareable filters.

Live site: https://yassarsaid27.github.io/student-dashboard-part2/


![screenshot](screenshot.png)

## What it does

- Asks for your name the first time and remembers it, so the greeting says "Welcome back, ..." next time.
- Light / dark theme. The first visit follows the system setting, after that it remembers your choice. "Forget me" clears the saved name.
- Task list: add, check off, delete. Everything is saved in localStorage so it survives a refresh.
- Filters (All / Pending / Done) are saved in the URL as `?filter=...` so a link opens the same view.
- Live clock that updates every second.
- A banner appears when the connection drops and disappears when it comes back.

## How to run

Open `index.html` in the browser. That's it, there is no build step.

## Notes

All saved data uses the `student-dashboard:` prefix so it is easy to find in Application > Local Storage.
Task text is inserted with `textContent`, not `innerHTML`, so typing HTML tags shows them as plain text.
