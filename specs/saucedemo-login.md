# Saucedemo Login Test Plan

## Application Overview

Swag Labs (https://www.saucedemo.com) is a demo e-commerce site. Its entry point is a single login form at `/` with a Username textbox, a Password textbox and a Login button. A credentials hint panel on the page lists the accepted usernames (`standard_user`, `locked_out_user`, `problem_user`, `performance_glitch_user`, `error_user`, `visual_user`) and the shared password (`secret_sauce`).

A successful login redirects to `/inventory.html`, which shows the Products page with 6 items. Failed logins stay on `/` and show a dismissible error banner (`role=alert`, prefixed "Epic sadface:") above the Login button.

Plan produced by read-only exploration with `playwright-cli` (headed). No test code was written.

### Observed elements (login page)

| Element | Accessible locator | Notes |
|---|---|---|
| Username | `getByRole('textbox', { name: 'Username' })` | `data-test="username"` |
| Password | `getByRole('textbox', { name: 'Password' })` | `data-test="password"` |
| Login button | `getByRole('button', { name: 'Login' })` | `data-test="login-button"` |
| Error banner | `getByRole('alert')` | `data-test="error"`; contains a "Dismiss error" button |

### Observed behaviour summary

| Input | URL after submit | Result |
|---|---|---|
| `standard_user` / `secret_sauce` | `/inventory.html` | Products page, 6 items |
| `locked_out_user` / `secret_sauce` | `/` | `Epic sadface: Sorry, this user has been locked out.` |
| empty / empty | `/` | `Epic sadface: Username is required` |
| `standard_user` / empty | `/` | `Epic sadface: Password is required` |
| `foo` / `bar` | `/` | `Epic sadface: Username and password do not match any user in this service` |

### Exploration notes

- Validation order is username first, then password, then credential lookup.
- After a failed submit, the entered field values are kept (username `standard_user` remained after the empty-password error).
- The browser console has a non-blocking "unload is not allowed" permissions-policy error on load. It is unrelated to login and should not be asserted on.
- Each scenario was run after a page reload, so scenarios do not depend on each other.

## Test Scenarios

### 1. Login

**Seed:** `tests/seed.spec.ts` (navigates to `https://www.saucedemo.com/`; to be created at generation time)

#### 1.1. standard-user-login-success

**File:** `tests/login/standard-user-login-success.spec.ts`

**Preconditions:**
- Browser is on `https://www.saucedemo.com/` with a fresh session (no cookies or storage).
- Login form is visible and empty.

**Steps:**
  1. Type `standard_user` into the Username field.
    - expect: Username field contains `standard_user`
  2. Type `secret_sauce` into the Password field.
    - expect: Password field contains a value (masked)
  3. Click the Login button.
    - expect: URL is `https://www.saucedemo.com/inventory.html`
    - expect: Page shows the "Products" title
    - expect: Product list shows 6 items
    - expect: Menu button and cart button are visible in the header
    - expect: No error banner is shown
    - expect: Login form is no longer shown

#### 1.2. locked-out-user-shows-error

**File:** `tests/login/locked-out-user-shows-error.spec.ts`

**Preconditions:**
- Browser is on `https://www.saucedemo.com/` with a fresh session.
- Login form is visible and empty.

**Steps:**
  1. Type `locked_out_user` into the Username field.
  2. Type `secret_sauce` into the Password field.
  3. Click the Login button.
    - expect: URL remains `https://www.saucedemo.com/`
    - expect: Error banner is visible with the text `Epic sadface: Sorry, this user has been locked out.`
    - expect: Login form is still visible
    - expect: Inventory page is not shown

#### 1.3. empty-username-shows-error

**File:** `tests/login/empty-username-shows-error.spec.ts`

**Preconditions:**
- Browser is on `https://www.saucedemo.com/` with a fresh session.
- Login form is visible and empty.

**Steps:**
  1. Leave both Username and Password empty and click the Login button.
    - expect: URL remains `https://www.saucedemo.com/`
    - expect: Error banner is visible with the text `Epic sadface: Username is required`
    - expect: Username and Password fields are still empty
    - expect: Login form is still visible

#### 1.4. empty-password-shows-error

**File:** `tests/login/empty-password-shows-error.spec.ts`

**Preconditions:**
- Browser is on `https://www.saucedemo.com/` with a fresh session.
- Login form is visible and empty.

**Steps:**
  1. Type `standard_user` into the Username field.
    - expect: Username field contains `standard_user`
  2. Leave the Password field empty and click the Login button.
    - expect: URL remains `https://www.saucedemo.com/`
    - expect: Error banner is visible with the text `Epic sadface: Password is required`
    - expect: Username field still contains `standard_user`
    - expect: Password field is empty

#### 1.5. invalid-credentials-show-error

**File:** `tests/login/invalid-credentials-show-error.spec.ts`

**Preconditions:**
- Browser is on `https://www.saucedemo.com/` with a fresh session.
- Login form is visible and empty.

**Steps:**
  1. Type `foo` into the Username field.
  2. Type `bar` into the Password field.
  3. Click the Login button.
    - expect: URL remains `https://www.saucedemo.com/`
    - expect: Error banner is visible with the text `Epic sadface: Username and password do not match any user in this service`
    - expect: Login form is still visible
    - expect: Inventory page is not shown

## Notes for generation

- Assert error text with `getByTestId('error')` (or `getByRole('alert')`), not with a text-based locator, so the locator does not contain the text being asserted.
- Do not assert on console output (see exploration notes).
- Out of scope for this plan: the other user types (`problem_user`, `performance_glitch_user`, `error_user`, `visual_user`), the "Dismiss error" button, and logout.
