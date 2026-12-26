import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t}from"./iframe-BAwY2PuK.js";import{n,t as r}from"./runtime-Bwvn7AEw.js";import{t as i}from"./react-Dl6wxFMh.js";import{n as a}from"./CommandShortcut-B-qmSK8I.js";import{n as o,t as s}from"./UseCommandShortcuts-y_MUhEwX.js";function c({onCommand:e}){let t=(0,l.useMemo)(()=>[{id:`mod-cmd`,label:`Mod Command`,shortcut:{mod:!0,key:`j`},perform:e},{id:`bare-cmd`,label:`Bare Command`,shortcut:{key:`q`},perform:e}],[e]);return o(t),(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`label`,{htmlFor:`test-input`,children:`Test input`}),(0,u.jsx)(`input`,{id:`test-input`,"data-testid":`input`}),(0,u.jsx)(`button`,{"data-testid":`btn`,children:`Button`})]})}var l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{r(),l=i(),s(),u=t(),n(),{expect:d,fn:f}=__STORYBOOK_MODULE_TEST__,p={component:c,title:`Actions/Command Palette/Use Command Shortcuts`,tags:[`autodocs`],args:{onCommand:f()}},m={},h={play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByTestId(`btn`)),await t.keyboard(a()?`{Meta>}j{/Meta}`:`{Control>}j{/Control}`),d(n.onCommand).toHaveBeenCalledOnce()}},g={play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByTestId(`input`)),await t.keyboard(`q`),d(n.onCommand).not.toHaveBeenCalled()}},_={play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByTestId(`btn`)),await t.keyboard(`q`),d(n.onCommand).toHaveBeenCalledOnce()}},v=[`Default`,`ModShortcutFires`,`BareShortcutBlockedInInput`,`BareShortcutFiresOutsideInput`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{} satisfies Story`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByTestId("btn"));
    await userEvent.keyboard(isMac() ? "{Meta>}j{/Meta}" : "{Control>}j{/Control}");
    expect(args.onCommand).toHaveBeenCalledOnce();
  },
} satisfies Story`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByTestId("input"));
    await userEvent.keyboard("q");
    expect(args.onCommand).not.toHaveBeenCalled();
  },
} satisfies Story`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByTestId("btn"));
    await userEvent.keyboard("q");
    expect(args.onCommand).toHaveBeenCalledOnce();
  },
} satisfies Story`,..._.parameters?.docs?.source}}}})))()}y();export{g as BareShortcutBlockedInInput,_ as BareShortcutFiresOutsideInput,m as Default,h as ModShortcutFires,v as __namedExportsOrder,p as default};