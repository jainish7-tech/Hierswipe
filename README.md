# HireSwipe — Phase 1 Web Application

**Tagline:** *Efficient recruitment processes*

HireSwipe is a complete, responsive, swipe-style recruitment platform built with **Core PHP 8, MySQL/MariaDB, HTML5, CSS3, JavaScript, Bootstrap 5, Bootstrap Icons, Leaflet/OpenStreetMap, and Jitsi Meet**. Designed to run locally on **XAMPP** without paid APIs, hosting, or third-party authentication.

---

## 1. Localhost URL & Database

| Setting | Value |
|---|---|
| **App URL** | `http://localhost/HireSwipe/` |
| **Database Host** | `localhost` (port `3306`) |
| **Database Name** | `hireswipe_db` |
| **Username** | `root` |
| **Password** | *(empty by default)* |
| **Config File** | `config/config.php` (template: `config/config.example.php`) |

---

## 2. Quick XAMPP Installation & Setup

1. Ensure this folder is placed at `C:\xampp\htdocs\HireSwipe\`.
2. Open **XAMPP Control Panel** and start **Apache** and **MySQL**.
3. Open **phpMyAdmin** (`http://localhost/phpmyadmin`), OR use the MySQL CLI:
   ```powershell
   C:\xampp\mysql\bin\mysql.exe -u root -e "SOURCE C:/xampp/htdocs/HireSwipe/database.sql"
   ```
   This creates `hireswipe_db`, all 17 normalized tables, all reference lists (18 industries, 19 company preferences), and realistic sample data.
4. Check `config/config.php` if your MySQL username/password differs from XAMPP defaults.
5. Open your browser to **`http://localhost/HireSwipe/`**.

---

## 3. Sample Login Credentials

All sample accounts share the password: **`Password123!`**

| Role Type | Email | Name / Company | Notes |
|---|---|---|---|
| **Employer** | `employer@hireswipe.demo` | Sarah Jenkins — *HarbourTech Solutions* | ICT employer, 4 active jobs, 1 soft-deleted demo job, Yearly plan |
| **Employer** | `employer2@hireswipe.demo` | Daniel Brooks — *BuildRight Civil Group* | Engineering employer, 4 active jobs |
| **Job Seeker** | `seeker@hireswipe.demo` | Liam Patel | Full-Stack Developer, ICT, 2 tickets, sample PDF CV |
| **Job Seeker** | `seeker2@hireswipe.demo` | Maya Chen | Civil Engineer, 3 tickets, sample PDF CV |
| **Job Seeker** | `seeker3@hireswipe.demo` | Noah Williams | Warehouse Supervisor, 3 tickets, sample PDF CV |
| **Both Roles** | `both@hireswipe.demo` | Priya Sharma — *BrightPath Marketing* | Has both Employer & Job Seeker profiles (use **Switch User**!) |
| **New User** | `newuser@hireswipe.demo` | Alex Rivera | No profile yet — lands on **Role Selection** screen |

> **Convenience:** The Sign-In page includes one-click demo buttons to populate these emails automatically.

---

## 4. Folder Structure

```
HireSwipe/
├── config/
│   ├── config.php              # Single central config (DB, URL, limits, plans, optional OAuth)
│   └── config.example.php      # Clean configuration template
├── includes/
│   ├── bootstrap.php           # Session hardening, error suppression, core includes
│   ├── db.php                  # PDO connection singleton (prepared statements, utf8mb4)
│   ├── auth.php                # Session auth, role checks, A4 redirect, role switching
│   ├── csrf.php                # CSRF token generation & validation (returns HTTP 403 on API)
│   ├── validation.php          # Server-side validation & PDF Section 9/10 rules
│   ├── upload.php              # Safe image (<=1MB JPG/PNG) & PDF (<=5MB) upload helpers
│   ├── helpers.php             # Escaping, flash, salary format, Jitsi URL, match/interview & notif logic
│   └── lang.php                # Centralized English UI messages
├── components/
│   ├── head.php                # Shared <head> with local Bootstrap 5, Icons, Leaflet, CSRF meta
│   ├── nav.php                 # Desktop sidebar + mobile header + notifications badge
│   ├── footer.php              # Mobile 4-tab bottom bar + shared scripts
│   ├── map_picker.php          # Reusable Leaflet + OpenStreetMap draggable pin picker
│   └── modals.php              # Confirm delete modal & Match celebration modal
├── auth/
│   ├── login.php               # Sign in (+ optional Google OAuth placeholder when configured)
│   ├── register.php            # Registration (starts 14-day free trial)
│   ├── verify-phone.php        # Clearly labelled Development Test OTP verification
│   ├── role-select.php         # "Looking for an Employee" / "Looking for Work"
│   └── logout.php              # POST logout with CSRF protection
├── setup/
│   ├── employer.php            # 8-step compulsory Employer setup wizard
│   └── job-seeker.php          # 12-step compulsory Job Seeker setup wizard
├── employer/
│   ├── home.php                # Candidate swipe cards (drag + buttons + modal + CV link)
│   ├── post-job.php            # Post job (locked company name, Leaflet pin, salary preview)
│   ├── edit-job.php            # "Edit Job Details" -> "Update Job"
│   ├── search.php              # Categories: People | Job | Invited | Applied
│   └── view-cv.php             # Authorized PDF CV download endpoint
├── job-seeker/
│   ├── home.php                # Job swipe cards (one at a time, rejected never returns)
│   └── apply.php               # Categories: Invited | Applied | More jobs for you (debounced, paginated)
├── shared/
│   ├── interviews.php          # Schedule heading + unique Jitsi Meet Join Interview buttons
│   ├── notifications.php       # Role-scoped in-app notifications list
│   ├── notification-settings.php # Persistent master + role-specific on/off switches
│   ├── profile.php             # Edit profile, Push notification, Update plan, Switch user, Sign out
│   ├── edit-profile.php        # Replace picture/logo, edit details, tickets, industries, preferences & CV
│   ├── plans.php               # 14-day trial status + Monthly / Quarterly / Yearly (no real payment)
│   ├── switch-role.php         # Seamless role switch without logging out
│   └── file.php                # Safe media server for uploaded avatars/logos
├── api/
│   ├── swipe.php               # Accept/reject swipe + auto match & interview trigger
│   ├── apply.php               # Apply to job + Accept/Decline invitations
│   ├── invite.php              # Invite candidate (duplicate protected)
│   ├── show-interest.php       # Employer shows interest in applicant -> match & interview
│   ├── delete-job.php          # Soft-delete job
│   ├── search-jobs.php         # Debounced paginated job search (10/page)
│   ├── search-people.php       # Debounced paginated candidate search + filters
│   └── notifications.php       # Unread count, mark read, persistent setting toggles
├── assets/
│   ├── css/app.css             # HireSwipe Navy (#162A4A) + Orange (#F26B21) theme
│   ├── js/                     # app.js, swipe.js, wizard.js, map-picker.js
│   ├── img/                    # logo.svg, default-avatar.svg, default-company.svg
│   └── vendor/                 # Local Bootstrap 5.3.3, Bootstrap Icons 1.11.3, Leaflet 1.9.4
├── uploads/                    # Safe generated filenames + .htaccess blocking script execution
├── docs/
│   ├── USER_GUIDE.md           # Short user guide with screenshots of major workflows
│   └── screenshots/            # Real captured desktop & mobile screenshots
├── database.sql                # Schema + reference data + sample data
├── .htaccess                   # Apache hardening & blocks access to config/includes/sql/md
└── index.php                   # Public landing page (auto-redirects when signed in)
```

---

## 5. Security & Validation Highlights

- **Password hashing:** `password_hash()` / `password_verify()` (bcrypt).
- **SQL Injection prevention:** 100% PDO prepared statements (`ATTR_EMULATE_PREPARES = false`).
- **XSS prevention:** Output escaped with `htmlspecialchars(..., ENT_QUOTES, 'UTF-8')` via `e()`.
- **CSRF protection:** Session tokens embedded in every form and verified via `hash_equals()` on all POST actions and AJAX endpoints (returns HTTP `403`).
- **Upload security:** Validates extension, MIME via `finfo`, image headers via `getimagesize()`, PDF magic bytes (`%PDF-`), size limits (images ≤ 1 MB, PDFs ≤ 5 MB), random filenames, and `uploads/.htaccess` disables script execution.
- **Authorization:** Role-based guards on every protected page and API endpoint; CVs served only via authorized `employer/view-cv.php`.
- **Soft deletion:** Jobs use `is_deleted = 1` + `deleted_at` so historical applications and interviews remain intact.
- **Safe errors:** `display_errors = 0`; raw DB/PHP errors are logged, never shown to users.

---

## 6. Assumptions & Client Open Questions (PDF Section 14)

- **Phone OTP:** Implemented as a clearly labelled **Development Test OTP** feature (`auth/verify-phone.php`) since no SMS provider is used in Phase 1.
- **Subscription Prices & Currency:** Default currency is `AUD` with placeholder prices (`$29` Monthly, `$75` Quarterly, `$199` Yearly) configurable in `config/config.php`. No real payment is taken.
- **Interview Trigger:** Created automatically for **both** (a) mutual interest match and (b) accepted invitation, using unique `https://meet.jit.si/HireSwipe-...` URLs.
- **Google Login:** Optional config hook present in `config/config.php` (`google_client_id`). **Facebook login is intentionally excluded** per Phase 1 scope.
- **Admin Panel:** Intentionally excluded per Phase 1 requirements (no administrator role).
