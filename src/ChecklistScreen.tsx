import React, { useEffect, useState } from "react";
import { FlatList, Pressable, Text, TextInput, View, StyleSheet } from "react-native";
import { newVisit, progress, toggle, type Visit } from "./checklist";
import { syncVisit, type Storage } from "./storage";

type Props = { storage: Storage; syncUrl?: string; fetchFn?: typeof fetch };

export default function ChecklistScreen({ storage, syncUrl = "https://example.com/api/visits", fetchFn }: Props) {
  const [visit, setVisit] = useState<Visit | null>(null);
  const [site, setSite] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => { storage.load().then(setVisit); }, [storage]);
  const update = (v: Visit) => { setVisit(v); storage.save(v); };

  if (!visit) {
    return (
      <View style={s.box}>
        <Text style={s.h1}>New site visit</Text>
        <TextInput placeholder="Site name" value={site} onChangeText={setSite} style={s.input} testID="site" />
        <Pressable onPress={() => site.trim() && update(newVisit(site.trim()))} style={s.btn} testID="start">
          <Text style={s.btnText}>Start checklist</Text>
        </Pressable>
      </View>
    );
  }
  return (
    <View style={s.box}>
      <Text style={s.h1}>{visit.site}</Text>
      <Text testID="progress">{progress(visit)}% done{visit.synced ? " · synced" : ""}</Text>
      <FlatList data={visit.items} keyExtractor={i => i.id} renderItem={({ item }) => (
        <Pressable onPress={() => update(toggle(visit, item.id))} testID={`item-${item.id}`} style={s.row}>
          <Text>{item.done ? "☑" : "☐"} {item.label}</Text>
        </Pressable>
      )} />
      <Pressable testID="sync" style={s.btn} onPress={async () => {
        try { update(await syncVisit(visit, syncUrl, fetchFn)); setMsg(""); } catch (e) { setMsg((e as Error).message); }
      }}><Text style={s.btnText}>Sync</Text></Pressable>
      {msg ? <Text testID="error">{msg}</Text> : null}
    </View>
  );
}

const s = StyleSheet.create({
  box: { padding: 16, gap: 8, flex: 1 }, h1: { fontSize: 22, fontWeight: "600" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 8 },
  btn: { backgroundColor: "#1f4e78", padding: 12, borderRadius: 6, alignItems: "center" }, btnText: { color: "white" },
  row: { paddingVertical: 10, borderBottomWidth: 1, borderColor: "#eee" },
});
