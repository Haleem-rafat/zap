export const selectStyles: any = {
  indicatorSeparator: (defaultStyles, state): void => ({
    ...defaultStyles,
    display: 'none',
  }),
  option: (defaultStyles, state): void => ({
    ...defaultStyles,
    color: '#353535',
    backgroundColor: state.isSelected && '#CEDDEF',
    cursor: 'pointer',
    ':active': {
      backgroundColor: '#CEDDEF',
    },
    ':hover': {
      backgroundColor: '#CEDDEF',
    },
    transition: 'all 250ms ease-in-out',
    borderRadius: '24px',
  }),

  control: (defaultStyles): void => ({
    ...defaultStyles,
    padding: '5px',
    border: 'none',
    boxShadow: 'none',
    borderRadius: '24px',
    Height: '44px',
  }),

  menu: (defaultStyles): void => ({
    ...defaultStyles,
    padding: '5px 10px',
    borderRadius: '24px',
    overflow: 'hidden',
    filter: 'drop-shadow(0 1px 1px rgb(0 0 0 / 0.05))',
  }),

  menuList: (defaultStyles): void => ({
    ...defaultStyles,
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  }),

  multiValueLabel: (defaultStyles): void => ({
    ...defaultStyles,
    color: '#F25E3D',
  }),
  multiValueRemove: (defaultStyles): void => ({
    ...defaultStyles,
    backgroundImage: 'url("../src/assets/icons/remove-icon-select.svg")',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    borderRadius: '9999px',
    ':hover': {
      backgroundColor: '#FCDFD8',
      color: 'FCDFD8',
    },
  }),
  dropdownIndicator: (defaultStyles, states) => ({
    ...defaultStyles,
    transition: 'all 250ms ease-in-out',
    transform: states.selectProps.menuIsOpen && 'rotate(180deg)',
    backgroundImage: 'url("../src/assets/icons/dropdown-Indicator-icon.svg")',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
  }),
  multiValue: (defaultStyles): void => ({
    ...defaultStyles,
    backgroundColor: '#FCDFD8',
    borderRadius: '9999px',
    color: '#F25E3D',
    padding: '0 0.5rem',
  }),

  input: (defaultStyles): void => ({
    ...defaultStyles,
    'input:focus': {
      boxShadow: 'none',
    },
  }),

  singleValue: (defaultStyles): void => ({ ...defaultStyles, color: '#353535' }),
};
