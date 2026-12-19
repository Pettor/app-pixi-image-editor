import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t}from"./iframe-Cj9ZIrwM.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{i,r as a}from"./useSetAtom-g0Mv_pEb.js";import{n as o,t as s}from"./UseCommandPalette-ktfS-bEM.js";import{n as c,t as l}from"./UseCommandPaletteShortcut-D6cxAuuK.js";function u(){let{isOpen:e}=o();return c(),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`span`,{"data-testid":`is-open`,children:String(e)}),(0,f.jsx)(`button`,{"data-testid":`btn`,children:`Focusable`})]})}function d(){return(0,f.jsx)(a,{children:(0,f.jsx)(u,{})})}var f,p,m,h,g,_;function v(){return(v=e((()=>{r(),i(),s(),l(),f=t(),n(),{expect:p}=__STORYBOOK_MODULE_TEST__,m={component:d,title:`Actions/Command Palette/Use Command Palette Shortcut`,tags:[`autodocs`]},h={play:async({canvas:e})=>{await p(e.getByTestId(`is-open`)).toHaveTextContent(`false`)}},g={play:async({canvas:e,userEvent:t})=>{await p(e.getByTestId(`is-open`)).toHaveTextContent(`false`),await t.click(e.getByTestId(`btn`)),await t.keyboard(`{Control>}k{/Control}`),await p(e.getByTestId(`is-open`)).toHaveTextContent(`true`),await t.keyboard(`{Control>}k{/Control}`),await p(e.getByTestId(`is-open`)).toHaveTextContent(`false`)}},_=[`Default`,`CtrlKToggles`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId("is-open")).toHaveTextContent("false");
  },
} satisfies Story`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByTestId("is-open")).toHaveTextContent("false");

    await userEvent.click(canvas.getByTestId("btn"));
    await userEvent.keyboard("{Control>}k{/Control}");
    await expect(canvas.getByTestId("is-open")).toHaveTextContent("true");

    await userEvent.keyboard("{Control>}k{/Control}");
    await expect(canvas.getByTestId("is-open")).toHaveTextContent("false");
  },
} satisfies Story`,...g.parameters?.docs?.source}}}})))()}v();export{g as CtrlKToggles,h as Default,_ as __namedExportsOrder,m as default};