import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t}from"./iframe-Cj9ZIrwM.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{i,r as a}from"./useSetAtom-g0Mv_pEb.js";import{i as o,n as s,r as c,t as l}from"./ToolbarZoomController-CtoNFM1v.js";function u(){return(0,d.jsx)(a,{children:(0,d.jsx)(l,{})})}var d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{r(),i(),o(),s(),d=t(),n(),{fn:f}=__STORYBOOK_MODULE_TEST__,{expect:p}=__STORYBOOK_MODULE_TEST__,m={component:c,title:`Editor/Toolbar/Zoom`,tags:[`autodocs`]},h={zoom:100,onZoomIn:f(),onZoomOut:f(),onResetZoom:f()},g={args:h},_={args:{...h,zoom:200}},v={args:h,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:/zoom in/i})),await p(h.onZoomIn).toHaveBeenCalled(),await t.click(e.getByRole(`button`,{name:/zoom out/i})),await p(h.onZoomOut).toHaveBeenCalled(),await t.click(e.getByTestId(`toolbar-zoom__reset`)),await p(h.onResetZoom).toHaveBeenCalled()}},y={render:()=>(0,d.jsx)(u,{}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:/zoom in/i})),await t.click(e.getByRole(`button`,{name:/zoom out/i})),await t.click(e.getByTestId(`toolbar-zoom__reset`))}},b=[`Default`,`ZoomedIn`,`WithInteractions`,`ControllerDefault`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, zoom: 200 },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /zoom in/i }));
    await expect(defaultArgs.onZoomIn).toHaveBeenCalled();

    await userEvent.click(canvas.getByRole("button", { name: /zoom out/i }));
    await expect(defaultArgs.onZoomOut).toHaveBeenCalled();

    await userEvent.click(canvas.getByTestId("toolbar-zoom__reset"));
    await expect(defaultArgs.onResetZoom).toHaveBeenCalled();
  },
} satisfies Story`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <ToolbarZoomControllerWrapper />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /zoom in/i }));
    await userEvent.click(canvas.getByRole("button", { name: /zoom out/i }));
    await userEvent.click(canvas.getByTestId("toolbar-zoom__reset"));
  },
} satisfies StoryObj<typeof ToolbarZoomControllerWrapper>`,...y.parameters?.docs?.source}}}})))()}x();export{y as ControllerDefault,g as Default,v as WithInteractions,_ as ZoomedIn,b as __namedExportsOrder,m as default};