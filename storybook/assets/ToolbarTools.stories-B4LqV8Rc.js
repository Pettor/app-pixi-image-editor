import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t}from"./iframe-BAwY2PuK.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{i,r as a}from"./useSetAtom-g0Mv_pEb.js";import{n as o,t as s,v as c,y as l}from"./ToolbarToolsController-CNuI6Pe9.js";function u(){return(0,d.jsx)(a,{children:(0,d.jsx)(s,{})})}var d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{r(),i(),l(),o(),d=t(),n(),{fn:f}=__STORYBOOK_MODULE_TEST__,p={component:c,title:`Editor/Toolbar/Tools`,tags:[`autodocs`]},m={lock:!1,showFitScreen:!0,onToggleFilterMenu:f(),onSwapLock:f(),onRotate:f(),onFlip:f(),onAdjustZoom:f()},h={args:m},g={args:{...m,lock:!0}},_={args:{...m,showFitScreen:!1}},v={args:m,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:/lock image to center/i})),await t.click(e.getByRole(`button`,{name:/actual size/i})),await t.click(e.getByRole(`button`,{name:/rotate 90° left/i})),await t.click(e.getByRole(`button`,{name:/rotate 90° right/i})),await t.click(e.getByRole(`button`,{name:/flip vertical/i})),await t.click(e.getByRole(`button`,{name:/flip horizontal/i})),await t.click(e.getByRole(`button`,{name:/filters/i}))}},y={args:{...m,lock:!0},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:/unlock image/i}))}},b={args:{...m,showFitScreen:!1},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:/fit to window/i}))}},x={render:()=>(0,d.jsx)(u,{}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:/rotate 90° left/i})),await t.click(e.getByRole(`button`,{name:/rotate 90° right/i})),await t.click(e.getByRole(`button`,{name:/flip vertical/i})),await t.click(e.getByRole(`button`,{name:/flip horizontal/i})),await t.click(e.getByRole(`button`,{name:/filters/i})),await t.click(e.getByRole(`button`,{name:/unlock image|lock image to center/i})),await t.click(e.getByRole(`button`,{name:/fit to window|actual size/i}))}},S=[`Default`,`Locked`,`WithFitToWindow`,`WithAllInteractions`,`WithLockedInteractions`,`WithFitToWindowInteraction`,`ControllerDefault`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, lock: true },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, showFitScreen: false },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /lock image to center/i }));
    await userEvent.click(canvas.getByRole("button", { name: /actual size/i }));
    await userEvent.click(canvas.getByRole("button", { name: /rotate 90° left/i }));
    await userEvent.click(canvas.getByRole("button", { name: /rotate 90° right/i }));
    await userEvent.click(canvas.getByRole("button", { name: /flip vertical/i }));
    await userEvent.click(canvas.getByRole("button", { name: /flip horizontal/i }));
    await userEvent.click(canvas.getByRole("button", { name: /filters/i }));
  },
} satisfies Story`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, lock: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /unlock image/i }));
  },
} satisfies Story`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, showFitScreen: false },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /fit to window/i }));
  },
} satisfies Story`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <ToolbarToolsControllerWrapper />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /rotate 90° left/i }));
    await userEvent.click(canvas.getByRole("button", { name: /rotate 90° right/i }));
    await userEvent.click(canvas.getByRole("button", { name: /flip vertical/i }));
    await userEvent.click(canvas.getByRole("button", { name: /flip horizontal/i }));
    await userEvent.click(canvas.getByRole("button", { name: /filters/i }));
    await userEvent.click(canvas.getByRole("button", { name: /unlock image|lock image to center/i }));
    await userEvent.click(canvas.getByRole("button", { name: /fit to window|actual size/i }));
  },
} satisfies StoryObj<typeof ToolbarToolsControllerWrapper>`,...x.parameters?.docs?.source}}}})))()}C();export{x as ControllerDefault,h as Default,g as Locked,v as WithAllInteractions,_ as WithFitToWindow,b as WithFitToWindowInteraction,y as WithLockedInteractions,S as __namedExportsOrder,p as default};