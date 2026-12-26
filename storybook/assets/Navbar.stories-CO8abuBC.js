import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t}from"./iframe-BAwY2PuK.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{i,n as a,r as o,t as s}from"./StorybookNavbarContentComponent-DerJSzg9.js";var c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{r(),a(),i(),c=t(),n(),{expect:l}=__STORYBOOK_MODULE_TEST__,u={component:o,title:`Shared/Navigation/Navbar`,parameters:{a11y:{config:{rules:[{id:`color-contrast`,enabled:!1},{id:`list`,enabled:!1},{id:`th-has-data-cells`,enabled:!1}]}},layout:`fullscreen`}},d={title:`This is a Header`},f={args:d},p={args:{...d,endElement:(0,c.jsx)(s,{})},parameters:{viewport:{value:`full`}}},m={args:d,play:async({canvas:e})=>{await l(e.getByRole(`banner`)).toBeInTheDocument(),window.scrollY=100,window.dispatchEvent(new Event(`scroll`)),window.scrollY=0,window.dispatchEvent(new Event(`scroll`))}},h=[`Standard`,`WithComponents`,`WithScrollInteraction`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    endElement: <StorybookNavbarContentComponent />,
  },
  parameters: { viewport: { value: "full" } },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("banner")).toBeInTheDocument();
    // Simulate scroll down then up to exercise the scroll handler branches
    window.scrollY = 100;
    window.dispatchEvent(new Event("scroll"));
    window.scrollY = 0;
    window.dispatchEvent(new Event("scroll"));
  },
} satisfies Story`,...m.parameters?.docs?.source}}}})))()}g();export{f as Standard,p as WithComponents,m as WithScrollInteraction,h as __namedExportsOrder,u as default};