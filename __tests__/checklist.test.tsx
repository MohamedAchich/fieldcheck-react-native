import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import ChecklistScreen from "../src/ChecklistScreen";
import { newVisit, toggle, progress } from "../src/checklist";

const memory = () => { let v: any = null; return { load: jest.fn(async () => v), save: jest.fn(async (x: any) => { v = x; }) }; };

test("progress logic", () => {
  let v = newVisit("Delta"); expect(progress(v)).toBe(0);
  v = toggle(toggle(v, "wan"), "fw"); expect(progress(v)).toBe(40);
});

test("start a visit, tick items and save offline", async () => {
  const st = memory();
  const ui = render(<ChecklistScreen storage={st} />);
  fireEvent.changeText(await ui.findByTestId("site"), "Delta warehouse");
  fireEvent.press(ui.getByTestId("start"));
  fireEvent.press(await ui.findByTestId("item-wan"));
  expect(ui.getByTestId("progress").props.children.join("")).toContain("20% done");
  expect(st.save).toHaveBeenLastCalledWith(expect.objectContaining({ site: "Delta warehouse" }));
});

test("sync success and failure", async () => {
  const st = memory(); await st.save(newVisit("Office"));
  const ok = jest.fn(async () => ({ ok: true })) as any;
  const ui = render(<ChecklistScreen storage={st} fetchFn={ok} />);
  fireEvent.press(await ui.findByTestId("sync"));
  await waitFor(() => expect(ui.getByTestId("progress").props.children.join("")).toContain("synced"));
  const bad = jest.fn(async () => ({ ok: false, status: 500 })) as any;
  const ui2 = render(<ChecklistScreen storage={st} fetchFn={bad} />);
  fireEvent.press(await ui2.findByTestId("sync"));
  expect((await ui2.findByTestId("error")).props.children).toBe("sync failed (500)");
});
