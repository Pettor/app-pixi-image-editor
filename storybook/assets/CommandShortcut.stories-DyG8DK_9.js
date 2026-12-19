import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t}from"./iframe-Cj9ZIrwM.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{n as i,r as a}from"./CommandShortcut-B-qmSK8I.js";function o(){return(0,s.jsx)(`div`,{"data-testid":`harness`})}var s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{r(),s=t(),n(),{expect:c}=__STORYBOOK_MODULE_TEST__,l={component:o,title:`Actions/Command Palette/Command Shortcut`,tags:[`autodocs`]},u={play:async()=>{let e=i();c(typeof e).toBe(`boolean`)}},d={play:async()=>{let e=i(),t=new KeyboardEvent(`keydown`,{key:`s`,ctrlKey:!e,metaKey:e});c(a(t,{mod:!0,key:`s`})).toBe(!0),c(a(t,{mod:!0,key:`k`})).toBe(!1)}},f={play:async()=>{let e=new KeyboardEvent(`keydown`,{key:`a`,shiftKey:!0}),t=new KeyboardEvent(`keydown`,{key:`a`});c(a(e,{shift:!0,key:`a`})).toBe(!0),c(a(t,{shift:!0,key:`a`})).toBe(!1),c(a(e,{key:`a`})).toBe(!1)}},p={play:async()=>{let e=new KeyboardEvent(`keydown`,{key:`d`,altKey:!0}),t=new KeyboardEvent(`keydown`,{key:`d`});c(a(e,{alt:!0,key:`d`})).toBe(!0),c(a(t,{alt:!0,key:`d`})).toBe(!1)}},m={play:async()=>{let e=new KeyboardEvent(`keydown`,{key:`K`});c(a(e,{key:`k`})).toBe(!0),c(a(e,{key:`K`})).toBe(!0)}},h=[`IsMacReturnsBool`,`MatchesModKey`,`MatchesShiftKey`,`MatchesAltKey`,`KeyCaseInsensitive`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  play: async () => {
    const result = isMac();
    expect(typeof result).toBe("boolean");
  },
} satisfies Story`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: async () => {
    const mac = isMac();
    const event = new KeyboardEvent("keydown", {
      key: "s",
      ctrlKey: !mac,
      metaKey: mac,
    });
    expect(matchesShortcut(event, { mod: true, key: "s" })).toBe(true);
    expect(matchesShortcut(event, { mod: true, key: "k" })).toBe(false);
  },
} satisfies Story`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  play: async () => {
    const withShift = new KeyboardEvent("keydown", { key: "a", shiftKey: true });
    const noShift = new KeyboardEvent("keydown", { key: "a" });

    expect(matchesShortcut(withShift, { shift: true, key: "a" })).toBe(true);
    expect(matchesShortcut(noShift, { shift: true, key: "a" })).toBe(false);
    expect(matchesShortcut(withShift, { key: "a" })).toBe(false);
  },
} satisfies Story`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async () => {
    const withAlt = new KeyboardEvent("keydown", { key: "d", altKey: true });
    const noAlt = new KeyboardEvent("keydown", { key: "d" });

    expect(matchesShortcut(withAlt, { alt: true, key: "d" })).toBe(true);
    expect(matchesShortcut(noAlt, { alt: true, key: "d" })).toBe(false);
  },
} satisfies Story`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  play: async () => {
    const event = new KeyboardEvent("keydown", { key: "K" });
    expect(matchesShortcut(event, { key: "k" })).toBe(true);
    expect(matchesShortcut(event, { key: "K" })).toBe(true);
  },
} satisfies Story`,...m.parameters?.docs?.source}}}})))()}g();export{u as IsMacReturnsBool,m as KeyCaseInsensitive,p as MatchesAltKey,d as MatchesModKey,f as MatchesShiftKey,h as __namedExportsOrder,l as default};