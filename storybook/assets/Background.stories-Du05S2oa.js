import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t}from"./iframe-BAwY2PuK.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{i,n as a,r as o,t as s}from"./GridBackground-n_CPuMEc.js";var c,l,u,d,f,p;function m(){return(m=e((()=>{r(),i(),a(),c=t(),n(),{expect:l}=__STORYBOOK_MODULE_TEST__,u={component:o,title:`Shared/Layout/Background/Blue Fade`,tags:[`autodocs`],parameters:{layout:`fullscreen`}},d={play:async({canvas:e})=>{let t=e.getByRole(`generic`);await l(t).toBeInTheDocument()}},f={name:`Grid Background`,render:()=>(0,c.jsx)(s,{}),play:async({canvas:e})=>{let t=e.getByRole(`generic`);await l(t).toBeInTheDocument()}},p=[`Default`,`GridBackgroundStory`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: async ({ canvas }) => {
    const el = canvas.getByRole("generic");
    await expect(el).toBeInTheDocument();
  },
} satisfies Story`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Grid Background",
  render: () => <GridBackground />,
  play: async ({ canvas }) => {
    const el = canvas.getByRole("generic");
    await expect(el).toBeInTheDocument();
  },
} satisfies StoryObj<typeof GridBackground>`,...f.parameters?.docs?.source}}}})))()}m();export{d as Default,f as GridBackgroundStory,p as __namedExportsOrder,u as default};