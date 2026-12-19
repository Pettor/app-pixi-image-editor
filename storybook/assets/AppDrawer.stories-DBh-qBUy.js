import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t}from"./iframe-Cj9ZIrwM.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{i,r as a}from"./useSetAtom-g0Mv_pEb.js";import{a as o,n as s,o as c,t as l}from"./AppDrawerController-DvxyQOns.js";import{n as u,t as d}from"./AppMenuAtoms-BNDq4hdz.js";import{n as f,t as p}from"./HydrateAtoms-G9OgHllb.js";function m(){return(0,h.jsx)(a,{children:(0,h.jsx)(p,{atomValues:[[d,!0]],children:(0,h.jsx)(l,{themeSwitchProps:{mode:`light`,onSwitch:g()},onNewImage:g(),onSaveImage:g()})})})}var h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{r(),i(),u(),c(),s(),f(),h=t(),n(),{fn:g}=__STORYBOOK_MODULE_TEST__,{expect:_}=__STORYBOOK_MODULE_TEST__,v={component:o,title:`Editor/App Drawer`},y={open:!0,themeSwitchProps:{mode:`light`,onSwitch:g()},onClose:g(),onNewImage:g(),onSaveImage:g()},b={args:y},x={args:{...y,open:!1}},S={args:y,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByTestId(`editor__drawer-new-image`)),await t.click(e.getByTestId(`editor__drawer-save-image`))}},C={render:()=>(0,h.jsx)(m,{}),play:async({canvas:e,userEvent:t})=>{await _(e.getByTestId(`editor__drawer-new-image`)).toBeInTheDocument(),await t.click(e.getByTestId(`editor__drawer-new-image`))}},w=[`Open`,`Closed`,`WithInteractions`,`ControllerOpen`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, open: false },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByTestId("editor__drawer-new-image"));
    await userEvent.click(canvas.getByTestId("editor__drawer-save-image"));
  },
} satisfies Story`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <AppDrawerControllerOpen />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByTestId("editor__drawer-new-image")).toBeInTheDocument();
    await userEvent.click(canvas.getByTestId("editor__drawer-new-image"));
  },
} satisfies StoryObj<typeof AppDrawerControllerOpen>`,...C.parameters?.docs?.source}}}})))()}T();export{x as Closed,C as ControllerOpen,b as Open,S as WithInteractions,w as __namedExportsOrder,v as default};