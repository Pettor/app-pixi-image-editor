import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-Bwvn7AEw.js";import{n as r,t as i}from"./FilterSlider-DS6J8Svg.js";var a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),r(),t(),{expect:a,fn:o}=__STORYBOOK_MODULE_TEST__,s={component:i,title:`Editor/Filter Drawer/Filter Slider`,tags:[`autodocs`]},c={label:`Brightness`,resetLabel:`Reset`,value:1,min:0,max:2,step:.1,rangeClassName:`range-primary`,ariaLabel:`Brightness`,onReset:o(),onChange:o()},l={args:c,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByTestId(`filter-slider__reset`)),await a(c.onReset).toHaveBeenCalled()}},u={args:{...c,value:0}},d={args:{...c,value:2}},f=[`Default`,`AtMinimum`,`AtMaximum`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByTestId("filter-slider__reset"));
    await expect(defaultArgs.onReset).toHaveBeenCalled();
  },
} satisfies Story`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, value: 0 },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, value: 2 },
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as AtMaximum,u as AtMinimum,l as Default,f as __namedExportsOrder,s as default};