"use client";

import { Slider } from "radix-ui";
import { Fragment, useState } from "react";

import type { Content } from "@/content/types";
import { estimateCharge } from "@/lib/charge";
import { fill, formatNumber } from "@/lib/format";

const BATTERIES_KWH = [40, 60, 80, 100];

/** How long a stop takes: pick a car and a charger, then drag the battery. */
export function ChargeCalculator({
  text,
  units,
  locale,
  dir,
}: {
  text: Content["calculator"];
  units: Content["units"];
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

  const time = Math.round(minutes);
  const hours = Math.floor(time / 60);

  return (
    <div>
      <div className="grid gap-x-10 gap-y-5 md:max-lg:grid-cols-2 xl:grid-cols-2">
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

      <output className="mt-7 grid gap-x-10 gap-y-5 md:items-end md:max-lg:grid-cols-2 lg:mt-9 xl:grid-cols-2">
        <Result label={text.time} large>
          {hours > 0 ? (
            <Figures
              text={units.hoursAndMinutes}
              values={[number(hours), number(time % 60)]}
            />
          ) : (
            <Figures text={units.minutes} values={[number(time)]} />
          )}
        </Result>
        <Result label={text.energy}>
          {fill(units.kwh, number(kwh, { maximumFractionDigits: 1 }))}
        </Result>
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
            className="grid h-11 grow cursor-pointer place-items-center rounded-full px-3 text-base font-medium tracking-tight whitespace-nowrap max-[23rem]:px-1 fa:px-2.5 fa:max-[23rem]:px-1 fa:max-[23rem]:text-[0.875rem] tabular-nums transition-colors duration-200 has-checked:bg-black has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-black"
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
          ? undefined
          : "flex items-baseline justify-between md:max-lg:block xl:block"
      }
    >
      <span className="block text-[0.9375rem] leading-5 tracking-tight text-black/70">
        {label}
      </span>
      <span
        className={
          large
            ? "mt-1 block text-[4rem] leading-none font-medium tracking-[-0.045em] whitespace-nowrap tabular-nums md:text-[4.375rem] lg:text-[5rem] fa:max-[23rem]:text-[3.5rem]"
            : "mt-1 block text-[1.75rem] leading-9 font-medium tracking-[-0.035em] whitespace-nowrap tabular-nums fa:text-[1.375rem]"
        }
      >
        {children}
      </span>
    </span>
  );
}

/** A text such as `{} h {} min`, with large numbers and small units. */
function Figures({ text, values }: { text: string; values: string[] }) {
  return text.split("{}").map((unit, index) => (
    <Fragment key={index}>
      {unit && (
        <span className="ms-[0.12em] text-[0.34em] tracking-[-0.03em]">
          {unit}
        </span>
      )}
      {values[index]}
    </Fragment>
  ));
}
