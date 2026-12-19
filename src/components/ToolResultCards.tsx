"use client";

import type React from "react";
import type { ToolCall } from "@tensorpass/aiconnect";
import type { ChatTurn, ToolActivity } from "@tensorpass/aiconnect-react";
import { CheckCircle2, Clock, MapPin, ShieldCheck, UtensilsCrossed } from "lucide-react";

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function displayText(value: unknown, fallback = "") {
  return typeof value === "string" || typeof value === "number" ? String(value) : fallback;
}

function safeParseJson(raw: string | null): Record<string, unknown> | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return isRecord(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function getCallArgs(call: ToolCall): Record<string, unknown> {
  const candidate = call as unknown as {
    arguments?: unknown;
    input?: unknown;
  };
  const raw = candidate.arguments ?? candidate.input;
  if (typeof raw === "string") {
    return safeParseJson(raw) ?? {};
  }
  return isRecord(raw) ? raw : {};
}

function formatApprovalBranch(rawBranch: string): string {
  const normalized = rawBranch.trim().toLowerCase();
  if (!normalized) return "Selected branch";
  if (normalized === "kemang" || normalized.includes("kemang")) return "Kemang";
  if (
    normalized === "bsd" ||
    normalized.includes("breeze") ||
    normalized.includes("tangerang")
  ) {
    return "BSD Breeze";
  }
  if (
    normalized === "menteng" ||
    normalized.includes("teuku umar") ||
    normalized.includes("central")
  ) {
    return "Menteng";
  }
  return "Selected branch";
}

export function renderReservationApproval(call: ToolCall): React.ReactNode {
  const args = getCallArgs(call);
  const branch = formatApprovalBranch(displayText(args.branchId));
  const date = displayText(args.date, "Today");
  const time = displayText(args.time, "19:30");
  const partySize = displayText(args.partySize, "2");
  const guestName = displayText(args.guestName, "Guest");
  const zone = displayText(args.zone, "Best available seating");

  return (
    <div className="mt-2 rounded-sm border border-[#DDDAD2] bg-[#F3F1EC] p-3 text-xs text-[#141210]">
      <div className="flex items-center gap-1.5 font-semibold text-[#1D2D44]">
        <ShieldCheck className="h-4 w-4" />
        <span>Confirm simulated reservation</span>
      </div>
      <dl className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1.5">
        <div>
          <dt className="text-[11px] text-[#5C5852]">Branch</dt>
          <dd className="font-medium">{branch}</dd>
        </div>
        <div>
          <dt className="text-[11px] text-[#5C5852]">Party size</dt>
          <dd className="font-medium">{partySize} guests</dd>
        </div>
        <div>
          <dt className="text-[11px] text-[#5C5852]">Date &amp; time</dt>
          <dd className="font-medium">
            {date}, {time} WIB
          </dd>
        </div>
        <div>
          <dt className="text-[11px] text-[#5C5852]">Seating</dt>
          <dd className="font-medium">{zone}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-[11px] text-[#5C5852]">Guest name</dt>
          <dd className="font-medium">{guestName}</dd>
        </div>
      </dl>
      <p className="mt-2.5 border-t border-[#DDDAD2] pt-2 text-[11px] text-[#5C5852]">
        Submitted only after you approve.
      </p>
    </div>
  );
}

function renderSingleActivity(activity: ToolActivity, index: number): React.ReactNode {
  const data = safeParseJson(activity.result);
  if (!data) return null;

  const toolName = activity.call.name;

  if (toolName === "get_menu" && Array.isArray(data.items)) {
    const items = data.items.filter(isRecord).filter((item) => typeof item.name === "string");
    if (items.length === 0) return null;
    return (
      <div
        key={`${toolName}-${index}`}
        className="rounded-sm border border-[#DDDAD2] bg-white p-3 text-xs"
      >
        <div className="mb-2 flex items-center gap-1.5 font-semibold text-[#1D2D44]">
          <UtensilsCrossed className="h-3.5 w-3.5" />
          <span>Menu matches ({items.length})</span>
        </div>
        <div className="divide-y divide-[#DDDAD2]">
          {items.slice(0, 4).map((item) => (
            <div
              key={displayText(item.id, `${toolName}-${index}`)}
              className="flex items-start justify-between gap-3 py-2 first:pt-0 last:pb-0"
            >
              <div>
                <p className="font-semibold text-[#141210]">{displayText(item.name)}</p>
                {typeof item.indonesianSubtitle === "string" ? (
                  <p className="text-[11px] italic text-[#5C5852]">
                    {displayText(item.indonesianSubtitle)}
                  </p>
                ) : null}
                <p className="mt-0.5 text-[11px] text-[#5C5852]">
                  {Array.isArray(item.allergens) && item.allergens.length > 0
                    ? `Contains ${item.allergens.filter((a) => typeof a === "string").join(", ")}`
                    : "No top-8 allergens"}
                </p>
              </div>
              <span className="shrink-0 text-[11px] font-semibold tabular-nums text-[#141210]">
                {displayText(item.priceFormatted)}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (toolName === "check_availability" && Array.isArray(data.availableSlots)) {
    const slots = data.availableSlots.filter(isRecord);
    return (
      <div
        key={`${toolName}-${index}`}
        className="rounded-sm border border-[#DDDAD2] bg-white p-3 text-xs"
      >
        <div className="mb-2 flex items-center gap-1.5 font-semibold text-[#1D2D44]">
          <Clock className="h-3.5 w-3.5" />
          <span>
            {displayText(data.branchName, "Branch")} ({displayText(data.date, "Today")})
          </span>
        </div>
        {slots.length === 0 ? (
          <p className="text-[#5C5852]">No open tables match that party size.</p>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {slots.map((slot, slotIdx) => {
              const time = displayText(slot.time, "--:--");
              const zone = displayText(slot.zone, "Seating");
              const tablesLeft = displayText(slot.tablesLeft, "0");
              return (
                <span
                  key={`${time}-${zone}-${slotIdx}`}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#DDDAD2] bg-[#F3F1EC] px-2.5 py-1 text-[11px] text-[#141210]"
                >
                  <strong className="tabular-nums">{time}</strong>
                  <span>{zone}</span>
                  <span className="text-[#1D2D44]">({tablesLeft} left)</span>
                </span>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (toolName === "reserve_table" && data.ok === true && isRecord(data.reservation)) {
    const r = data.reservation;
    const duplicatePrevented = data.duplicatePrevented === true;
    const bookingCode = displayText(r.bookingCode, "Confirmed");
    const guestName = displayText(r.guestName, "Guest");
    const partySize = displayText(r.partySize, "2");
    const branchName = displayText(r.branchName, "Selected branch");
    const zone = displayText(r.zone, "Seating");
    const date = displayText(r.date, "Today");
    const time = displayText(r.time, "19:30");

    return (
      <div
        key={`${toolName}-${index}`}
        className="rounded-sm border border-[#1D2D44]/30 bg-[#1D2D44]/8 p-3 text-xs text-[#141210]"
      >
        <div className="flex items-center gap-1.5 font-semibold text-[#1D2D44]">
          <CheckCircle2 className="h-4 w-4" />
          <span>
            {duplicatePrevented
              ? `Already booked, showing existing reservation (${bookingCode})`
              : `Simulated reservation confirmed (${bookingCode})`}
          </span>
        </div>
        <p className="mt-1 text-[#141210]">
          {guestName}, {partySize} guests at {branchName} ({zone}) on {date} at {time} WIB.
        </p>
      </div>
    );
  }

  if (toolName === "list_locations" && Array.isArray(data.locations)) {
    const locs = data.locations.filter(isRecord).filter((loc) => typeof loc.name === "string");
    if (locs.length === 0) return null;
    return (
      <div
        key={`${toolName}-${index}`}
        className="rounded-sm border border-[#DDDAD2] bg-white p-3 text-xs"
      >
        <div className="mb-1.5 flex items-center gap-1.5 font-semibold text-[#1D2D44]">
          <MapPin className="h-3.5 w-3.5" />
          <span>Nusantarenz branches</span>
        </div>
        <ul className="divide-y divide-[#DDDAD2]">
          {locs.map((loc, locIdx) => (
            <li
              key={displayText(loc.id, `${toolName}-${locIdx}`)}
              className="flex items-center justify-between gap-2 py-1.5 first:pt-0 last:pb-0"
            >
              <span className="font-medium text-[#141210]">{displayText(loc.name)}</span>
              <span className="text-[11px] text-[#5C5852]">{displayText(loc.hours)}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return null;
}

export function renderRestaurantToolResults(turn: ChatTurn): React.ReactNode {
  const rendered = turn.tools
    .map((activity, idx) => renderSingleActivity(activity, idx))
    .filter(Boolean);

  if (rendered.length === 0) return null;

  return <div className="mt-2 space-y-2">{rendered}</div>;
}
