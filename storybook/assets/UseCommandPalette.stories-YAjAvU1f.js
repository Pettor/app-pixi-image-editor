import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t}from"./iframe-Cj9ZIrwM.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{i,r as a}from"./useSetAtom-g0Mv_pEb.js";import{n as o,t as s}from"./UseCommandPalette-ktfS-bEM.js";function c(){let{isOpen:e,open:t,close:n,toggle:r}=o();return(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`span`,{"data-testid":`is-open`,children:String(e)}),(0,u.jsx)(`button`,{"data-testid":`btn-open`,onClick:t,children:`Open`}),(0,u.jsx)(`button`,{"data-testid":`btn-close`,onClick:n,children:`Close`}),(0,u.jsx)(`button`,{"data-testid":`btn-toggle`,onClick:r,children:`Toggle`})]})}function l(){return(0,u.jsx)(a,{children:(0,u.jsx)(c,{})})}var u,d,f,p,m,h,g;function _(){return(_=e((()=>{r(),i(),s(),u=t(),n(),{expect:d}=__STORYBOOK_MODULE_TEST__,f={component:l,title:`Actions/Command Palette/Use Command Palette`,tags:[`autodocs`]},p={play:async({canvas:e})=>{await d(e.getByTestId(`is-open`)).toHaveTextContent(`false`)}},m={play:async({canvas:e,userEvent:t})=>{await t.click(e.getByTestId(`btn-open`)),await d(e.getByTestId(`is-open`)).toHaveTextContent(`true`),await t.click(e.getByTestId(`btn-close`)),await d(e.getByTestId(`is-open`)).toHaveTextContent(`false`)}},h={play:async({canvas:e,userEvent:t})=>{await d(e.getByTestId(`is-open`)).toHaveTextContent(`false`),await t.click(e.getByTestId(`btn-toggle`)),await d(e.getByTestId(`is-open`)).toHaveTextContent(`true`),await t.click(e.getByTestId(`btn-toggle`)),await d(e.getByTestId(`is-open`)).toHaveTextContent(`false`)}},g=[`Default`,`OpenAndClose`,`ToggleState`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId("is-open")).toHaveTextContent("false");
  },
} satisfies Story`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByTestId("btn-open"));
    await expect(canvas.getByTestId("is-open")).toHaveTextContent("true");

    await userEvent.click(canvas.getByTestId("btn-close"));
    await expect(canvas.getByTestId("is-open")).toHaveTextContent("false");
  },
} satisfies Story`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByTestId("is-open")).toHaveTextContent("false");

    await userEvent.click(canvas.getByTestId("btn-toggle"));
    await expect(canvas.getByTestId("is-open")).toHaveTextContent("true");

    await userEvent.click(canvas.getByTestId("btn-toggle"));
    await expect(canvas.getByTestId("is-open")).toHaveTextContent("false");
  },
} satisfies Story`,...h.parameters?.docs?.source}}}})))()}_();export{p as Default,m as OpenAndClose,h as ToggleState,g as __namedExportsOrder,f as default};