"use client";

import { Slider } from "radix-ui";
import { useState } from "react";

import type { Content } from "@/content/types";
import { estimateCharge } from "@/lib/charge";
import { fill, formatNumber } from "@/lib/format";

const BATTERIES_KWH = [40, 60, 80, 100];

const cents = { minimumFractionDigits: 2, maximumFractionDigits: 2 };

/** What a stop costs: pick a car and a charger, then drag the battery. */
export function ChargeCalculator({
  text,
  units,
  rate,
  locale,
  dir,
}: {
  text: Content["calculator"];
  units: Content["units"];
  /** Per kWh. */
  rate: number;
  locale: Content["locale"];
  dir: Content["dir"];
}) {
  const [[from, to], setLevels] = useState<number[]>([20, 80]);
  const [batteryKwh, setBatteryKwh] = useState<number>(60);
  const [chargerKw, setChargerKw] = useState<number>(150);
  const { kwh, minutes } = estimateCharge({ from, to, batteryKwh, chargerKw });
  const number = (value: number, options?: Intl.NumberFormatOptions) =>
    formatNumber(value, locale, options);
  const percent = (value: number) => fill(units.percent, number(value));

  function time(minutes: number) {
    const rounded = Math.round(minutes);
    if (rounded < 60) return fill(units.minutes, number(rounded));
    const hours = Math.floor(rounded / 60);
    return fill(units.hoursAndMinutes, number(hours), number(rounded % 60));
  }

  return (
    <div>
      <div className="grid gap-x-10 gap-y-5 md:grid-cols-[1.35fr_1fr]">
        <Choice
          name="battery"
          label={text.battery}
          options={BATTERIES_KWH.map((size) => ({
            value: size,
            label: number(size),
          }))}
          value={batteryKwh}
          onChange={setBatteryKwh}
        />
        <Choice
          name="charger"
          label={text.charger}
          options={text.chargers.map(({ label, kw }) => ({
            value: kw,
            label: `${label} ${fill(units.kw, number(kw))}`,
          }))}
          value={chargerKw}
          onChange={setChargerKw}
        />
      </div>

      <div
        aria-hidden="true"
        className="mt-8 mb-3 flex justify-between tracking-tight lg:mt-10"
      >
        <Level label={text.from}>{percent(from)}</Level>
        <Level label={text.to}>{percent(to)}</Level>
      </div>
      <Slider.Root
        value={[from, to]}
        onValueChange={setLevels}
        step={5}
        minStepsBetweenThumbs={2}
        dir={dir}
        className="battery me-3"
      >
        <Slider.Track className="battery-inside">
          <span className="battery-had" style={{ width: `${from}%` }} />
          <Slider.Range className="battery-added" />
        </Slider.Track>
        {[text.from, text.to].map((label, index) => (
          <Slider.Thumb
            key={label}
            aria-label={label}
            aria-valuetext={percent([from, to][index])}
            className="battery-handle"
          />
        ))}
      </Slider.Root>

      <output className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-[1.35fr_0.5fr_0.5fr] md:items-end lg:mt-9">
        <Result label={text.cost} large>
          {fill(units.money, number(kwh * rate, cents))}
        </Result>
        <Result label={text.energy}>
          {fill(units.kwh, number(kwh, { maximumFractionDigits: 1 }))}
        </Result>
        <Result label={text.time}>{time(minutes)}</Result>
      </output>
      <p className="mt-4 text-[0.9375rem] leading-5.5 tracking-tight text-black/70">
        {text.note}
      </p>
    </div>
  );
}

function Choice({
  name,
  label,
  options,
  value,
  onChange,
}: {
  name: string;
  label: string;
  options: { value: number; label: string }[];
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-[0.9375rem] leading-5 tracking-tight text-black/70">
        {label}
      </legend>
      <div className="flex rounded-full bg-white p-1">
        {options.map((option) => (
          <label
            key={option.value}
            className="grid h-11 grow cursor-pointer place-items-center rounded-full px-3 text-base font-medium tracking-tight whitespace-nowrap max-[23rem]:px-1 fa:max-[23rem]:text-[0.875rem] tabular-nums transition-colors duration-200 has-checked:bg-black has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-black"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Level({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <span className="flex items-baseline gap-2 last:flex-row-reverse">
      <span className="text-[1.75rem] leading-8 font-medium tracking-[-0.035em] tabular-nums md:text-[2.25rem]">
        {children}
      </span>
      <span className="text-[0.9375rem] text-black/70">{label}</span>
    </span>
  );
}

function Result({
  label,
  large = false,
  children,
}: {
  label: string;
  large?: boolean;
  children: React.ReactNode;
}) {
  return (
    <span
      className={
        large
          ? "max-md:col-span-2"
          : "fa:max-md:col-span-2 fa:max-md:flex fa:max-md:items-baseline fa:max-md:justify-between"
      }
    >
      <span className="block text-[0.9375rem] leading-5 tracking-tight text-black/70">
        {label}
      </span>
      <span
        className={
          large
            ? "mt-1 block text-[4rem] leading-none font-medium tracking-[-0.045em] tabular-nums md:text-[5.5rem]"
            : "mt-1 block text-[1.75rem] leading-9 font-medium tracking-[-0.035em] whitespace-nowrap tabular-nums fa:text-[1.375rem]"
        }
      >
        {children}
      </span>
    </span>
  );
}
