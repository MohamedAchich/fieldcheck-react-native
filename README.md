# fieldcheck-react-native

**React Native** (Expo, TypeScript) app for field technicians: start a site visit, tick an installation checklist,
work fully offline and sync the visit to a backend when the network is back.

- Functional components with hooks, `FlatList`, `StyleSheet`, `Pressable`
- Offline-first persistence with **AsyncStorage**; sync over a REST API with error handling
- Pure checklist logic separated from the UI
- Component tests with **Jest** (`jest-expo`) and **React Native Testing Library**; type-check in CI
- Runs on Android and iOS with Expo (`npm run android`, `npm run ios`)

```bash
npm install && npm test && npx expo start
```
