export const selectStyles: any = {
  indicatorSeparator: (defaultStyles, state): void => ({
    ...defaultStyles,
    display: 'none',
  }),
  option: (defaultStyles, state): void => ({
    ...defaultStyles,
    color: state.isSelected ? '#ffff' : '#353535',
    backgroundColor: state.isSelected && '#5C60D6',
    cursor: 'pointer',
    ':active': {
      backgroundColor: '#5C60D6',
      color: '#ffff',
    },
    ':hover': {
      backgroundColor: '#5C60D6',
      color: '#ffff',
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
    color: '#ffff',
  }),
  multiValueRemove: (defaultStyles): void => ({
    ...defaultStyles,
    backgroundImage: 'url("../src/assets/icons/remove-icon-select.svg")',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    borderRadius: '9999px',
    ':hover': {
      backgroundColor: '#6FC4D1',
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
    backgroundColor: '#6FC4D1',
    borderRadius: '9999px',
    color: '#ffff',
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
