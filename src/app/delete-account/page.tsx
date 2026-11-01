"use client";

import React from "react";
import Link from "next/link";

export default function DeleteAccount() {
  const currentYear = new Date().getFullYear();

  return (
    <div
      className="
        flex flex-col overflow-hidden
        min-h-screen px-6 py-10 pb-20
        bg-gray-50 dark:bg-gray-900
        relative items-center justify-start
      "
    >
      {/* Heading */}
      <h1
        className="
          mb-4 text-3xl font-extrabold text-gray-900
          dark:text-white sm:text-4xl
          text-center
        "
      >
        Delete Your Account
      </h1>
      <p
        className="
          max-w-3xl mx-auto mb-8 text-center
          text-gray-600 dark:text-gray-400
        "
      >
        Islamic Society of Norman &middot; Muslim Noor
      </p>

      {/* Content */}
      <div className="max-w-3xl mx-auto space-y-6 text-gray-700 dark:text-gray-300">
        <p>
          You can delete your account and the data connected to it at any time. There are two
          ways to do it, and both remove the same information.
        </p>

        <h2 className="text-xl font-semibold mt-4">1. Delete It In The App</h2>
        <ol className="list-decimal list-inside space-y-2">
          <li>Open the app and sign in.</li>
          <li>
            Tap the <strong>person icon</strong>, then the <strong>gear icon</strong> (Settings).
          </li>
          <li>Open <strong>Account</strong>.</li>
          <li>Tap <strong>Delete account</strong> and confirm.</li>
        </ol>
        <p>Your account is deleted straight away and you are signed out.</p>

        <h2 className="text-xl font-semibold mt-4">2. Ask Us To Delete It</h2>
        <p>
          If you no longer have the app installed, email us from the address you signed up with
          and ask for your account to be deleted. Please put &ldquo;Delete my account&rdquo; in
          the subject line so we can find it quickly.
        </p>
        <p>
          <a
            href="mailto:contact@muslimnoor.com?subject=Delete%20my%20account"
            className="text-emerald-600 hover:underline"
          >
            contact@muslimnoor.com
          </a>
        </p>
        <p>
          We confirm the request from your sign-up address and delete the account within
          <strong> 30 days</strong>. We will reply once it is done.
        </p>

        <h2 className="text-xl font-semibold mt-4">3. What Gets Deleted</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>Removed immediately:</strong> your name, email address, profile details,
            sign-in credentials, the mosque you joined, your saved preferences, and the
            notification token for your device.
          </li>
          <li>
            <strong>Kept, and why:</strong> records of donations are retained for as long as US
            tax and accounting rules require. They stay with the donation rather than with your
            account, and are never used to contact you.
          </li>
          <li>
            <strong>Not applicable:</strong> anonymous, aggregated usage and crash statistics
            cannot be traced back to you, so they are not tied to your account.
          </li>
        </ul>

        <h2 className="text-xl font-semibold mt-4">4. Questions</h2>
        <p>
          Write to us, or read the privacy policy for the full detail on what we collect and why:
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            Email:{" "}
            <a
              href="mailto:contact@muslimnoor.com"
              className="text-emerald-600 hover:underline"
            >
              contact@muslimnoor.com
            </a>
          </li>
          <li>Phone: +1 405‑981‑8292</li>
          <li>
            Privacy Policy:{" "}
            <Link href="/privacy-policy" className="text-emerald-600 hover:underline">
              muslimnoor.com/privacy-policy
            </Link>
          </li>
        </ul>
      </div>

      {/* Footer */}
      <p
        className="
          text-sm text-center text-gray-500
          absolute bottom-6 dark:text-gray-400
        "
      >
        &copy; {currentYear} Muslim Noor. All rights reserved.
      </p>
    </div>
  );
}
