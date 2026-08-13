"use client";

import { FormEvent, useState } from "react";

export default function AddressSearch() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Risk profile lookup is coming next.");
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="addressSearch">
        <label htmlFor="wallet-address" className="sr-only">
          Wallet address
        </label>
        <input
          id="wallet-address"
          name="address"
          type="text"
          inputMode="text"
          autoComplete="off"
          spellCheck={false}
          required
          pattern="^0x[a-fA-F0-9]{40}$"
          title="Enter a valid EVM wallet address"
          aria-describedby="search-status"
          placeholder="Enter a wallet address  0x…"
          onChange={() => message && setMessage("")}
          className="input"
        />
        <button
          type="submit"
          aria-label="Search address"
          className="button addressSearch__button"
        >
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
          >
            <path d="M3.75 9h10.5M10 4.75 14.25 9 10 13.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
          </svg>
        </button>
      </form>
      <p
        id="search-status"
        aria-live="polite"
        className="text addressSearch__status"
      >
        {message}
      </p>
    </div>
  );
}
