import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-Bwvn7AEw.js";import{n as r,t as i}from"./AboutModal-CY3l0vy7.js";var a,o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),r(),t(),{expect:a,fn:o,userEvent:s,within:c}=__STORYBOOK_MODULE_TEST__,l={component:i,title:`Actions/About Modal`,parameters:{layout:`fullscreen`}},u={isOpen:!0,onClose:()=>{}},d={args:u,play:async({canvasElement:e})=>{let t=c(e.ownerDocument.body);a(await t.findByText(`Pixi Image Editor`)).toBeTruthy(),a(t.getByTestId(`about-modal__version`)).toBeTruthy()}},f={args:{...u,isOpen:!1}},p={args:{...u,onClose:o()},play:async({canvasElement:e,args:t})=>{let n=await c(e.ownerDocument.body).findByRole(`button`,{name:`Close`});await s.click(n),a(t.onClose).toHaveBeenCalledOnce()}},m={args:u,globals:{viewport:{value:`iphonex`}}},h=[`Open`,`Closed`,`CloseButton`,`Phone`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement.ownerDocument.body);
    expect(await canvas.findByText("Pixi Image Editor")).toBeTruthy();
    expect(canvas.getByTestId("about-modal__version")).toBeTruthy();
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    isOpen: false,
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    onClose: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement.ownerDocument.body);
    const closeBtn = await canvas.findByRole("button", { name: "Close" });
    await userEvent.click(closeBtn);
    expect(args.onClose).toHaveBeenCalledOnce();
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  globals: { viewport: { value: "iphonex" } },
}`,...m.parameters?.docs?.source}}}})))()}g();export{p as CloseButton,f as Closed,d as Open,m as Phone,h as __namedExportsOrder,l as default};