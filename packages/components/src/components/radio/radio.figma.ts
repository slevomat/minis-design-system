import figma, { html } from '@figma/code-connect/html';

figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6923-185',
  {
    props: {
      groupValue: figma.enum('Selected', {
        Unselected: '',
        Selected: 'a',
      }),
      disabled: figma.enum('State', {
        Default: false,
        Hover: false,
        Disabled: true,
      }),
      label: figma.boolean('Show label', {
        true: figma.string('Label'),
        false: undefined,
      }),
    },
    example: ({ groupValue, disabled, label }) => html`
      <minis-radio-group name="option" value="${groupValue}">
        <minis-radio value="a" disabled="${disabled}">${label}</minis-radio>
      </minis-radio-group>
    `,
  },
);

figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6923-219',
  {
    props: {
      variant: figma.enum('Variant', {
        Default: 'default',
        List: 'list',
      }),
    },
    example: ({ variant }) => html`
      <minis-radio-group name="delivery" label="Delivery" value="post" variant="${variant}">
        <minis-radio value="post">Czech Post</minis-radio>
        <minis-radio value="pickup">Pickup point</minis-radio>
        <minis-radio value="courier">Courier to the door</minis-radio>
      </minis-radio-group>
    `,
  },
);
