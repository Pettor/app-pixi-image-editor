import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t}from"./iframe-BAwY2PuK.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{i,r as a}from"./useSetAtom-g0Mv_pEb.js";import{i as o,n as s,r as c,t as l}from"./ToolbarMenuController-BKloIMA9.js";function u(){return(0,d.jsx)(a,{children:(0,d.jsx)(l,{})})}var d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{r(),i(),o(),s(),d=t(),n(),{fn:f}=__STORYBOOK_MODULE_TEST__,{expect:p}=__STORYBOOK_MODULE_TEST__,m={component:c,title:`Editor/Toolbar/Menu`,tags:[`autodocs`]},h={args:{onToggle:f()}},g={args:{onToggle:f()},play:async({canvas:e,userEvent:t})=>{let n=e.getByTestId(`editor__menu-button`);await t.click(n),await p(h.args?.onToggle).not.toHaveBeenCalled(),await p(n).toBeInTheDocument()}},_={render:()=>(0,d.jsx)(u,{}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByTestId(`editor__menu-button`)),await t.click(e.getByTestId(`editor__menu-button`))}},v=[`Default`,`WithInteraction`,`ControllerDefault`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { onToggle: fn() },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { onToggle: fn() },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByTestId("editor__menu-button");
    await userEvent.click(button);
    await expect(Default.args?.onToggle).not.toHaveBeenCalled();
    await expect(button).toBeInTheDocument();
  },
} satisfies Story`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <ToolbarMenuControllerWrapper />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByTestId("editor__menu-button"));
    await userEvent.click(canvas.getByTestId("editor__menu-button"));
  },
} satisfies StoryObj<typeof ToolbarMenuControllerWrapper>`,..._.parameters?.docs?.source}}}})))()}y();export{_ as ControllerDefault,h as Default,g as WithInteraction,v as __namedExportsOrder,m as default};