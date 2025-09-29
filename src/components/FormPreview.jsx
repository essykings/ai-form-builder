import React, { useMemo } from 'react';
import { Form, FormElement, Field } from '@progress/kendo-react-form';
import { Button } from '@progress/kendo-react-buttons';
import {
  TextBox,
  TextArea,
  MaskedTextBox,
  NumericTextBox,
  Checkbox,
  RadioButton,
  Slider,
  RangeSlider,
  Switch,
  Rating,
  ColorPicker,
} from '@progress/kendo-react-inputs';
import {
  DropDownList,
  MultiSelect,
  ComboBox,
  AutoComplete,
} from '@progress/kendo-react-dropdowns';
import { Upload } from '@progress/kendo-react-upload';
import { DatePicker, TimePicker } from '@progress/kendo-react-dateinputs';
import { IntlProvider, IntlService } from '@progress/kendo-react-intl';

import '@progress/kendo-theme-default/dist/all.css';

// ---------------------------
// Custom Field Components
// ---------------------------

// Generic Input (text, email, password, textarea, maskedtext, date, time)
const FormInput = ({
  value,
  onChange,
  label,
  id,
  type,
  touched,
  validationMessage,
  placeholder,
  mask,
  format,
}) => {
  const showError = touched && validationMessage;
  let Editor;
  if (type === 'textarea') Editor = TextArea;
  else if (type === 'maskedtext') Editor = MaskedTextBox;
  else if (type === 'date') Editor = DatePicker;
  else if (type === 'time') Editor = TimePicker;
  else Editor = TextBox;

  const intl = new IntlService('en');

  // Convert string to Date for date/time fields
  const displayValue =
    type === 'date' && value && typeof value === 'string'
      ? (() => {
          const date = new Date(value);
          return isNaN(date) ? null : date;
        })()
      : type === 'time' && value && typeof value === 'string'
      ? (() => {
          const timeMatch =
            value.match(/^\d{2}:\d{2}$/) || value.match(/T(\d{2}:\d{2})/);
          if (timeMatch) {
            const [hours, minutes] = (
              timeMatch[0].startsWith('T') ? timeMatch[1] : timeMatch[0]
            )
              .split(':')
              .map(Number);
            const date = new Date();
            date.setHours(hours, minutes, 0, 0);
            return isNaN(date) ? null : date;
          }
          return null;
        })()
      : typeof value === 'string' || value == null
      ? value ?? ''
      : String(value);

  return (
    <div className="k-form-field">
      <label htmlFor={id}>{label}</label>
      <Editor
        id={id}
        type={
          type !== 'maskedtext' && type !== 'date' && type !== 'time'
            ? type
            : undefined
        }
        value={
          type === 'date' || type === 'time'
            ? isNaN(displayValue)
              ? null
              : displayValue
            : displayValue
        }
        onChange={(e) => {
          const formattedValue =
            type === 'date' && e.value
              ? intl.formatDate(e.value, 'yyyy-MM-dd')
              : type === 'time' && e.value
              ? intl.formatDate(e.value, 'HH:mm')
              : e.value;
          onChange({ value: formattedValue });
        }}
        placeholder={placeholder}
        mask={mask}
        format={
          format ||
          (type === 'date'
            ? 'yyyy-MM-dd'
            : type === 'time'
            ? 'HH:mm'
            : undefined)
        }
      />
      {showError && <div className="k-form-error">{validationMessage}</div>}
    </div>
  );
};

// Number Input
const FormNumericInput = ({
  value,
  onChange,
  label,
  id,
  touched,
  validationMessage,
  min,
  max,
  step,
}) => {
  const showError = touched && validationMessage;
  return (
    <div className="k-form-field">
      <label htmlFor={id}>{label}</label>
      <NumericTextBox
        id={id}
        value={value}
        onChange={(e) => onChange({ value: e.value })}
        min={min}
        max={max}
        step={step}
      />
      {showError && <div className="k-form-error">{validationMessage}</div>}
    </div>
  );
};

// Checkbox (single)
const FormCheckbox = ({
  value,
  onChange,
  label,
  id,
  touched,
  validationMessage,
}) => {
  const showError = touched && validationMessage;
  return (
    <div className="k-form-field">
      <Checkbox
        id={id}
        checked={value}
        onChange={(e) => onChange({ value: e.value })}
        label={label}
      />
      {showError && <div className="k-form-error">{validationMessage}</div>}
    </div>
  );
};

// Checkbox Group
const FormCheckboxGroup = ({
  value = [],
  onChange,
  label,
  id,
  options = [],
  textField = 'text',
  dataItemKey = 'value',
  touched,
  validationMessage,
}) => {
  const showError = touched && validationMessage;
  const handleChange = (itemValue, checked) => {
    const newValue = checked
      ? [...value, itemValue]
      : value.filter((v) => v !== itemValue);
    onChange({ value: newValue });
  };

  return (
    <div className="k-form-field">
      <label>{label}</label>
      <div className="k-checkbox-list">
        {options.map((option) => (
          <Checkbox
            key={option[dataItemKey]}
            checked={value.includes(option[dataItemKey])}
            onChange={(e) => handleChange(option[dataItemKey], e.value)}
            label={option[textField]}
          />
        ))}
      </div>
      {showError && <div className="k-form-error">{validationMessage}</div>}
    </div>
  );
};

// Radio Group
const FormRadioGroup = ({
  value,
  onChange,
  label,
  id,
  options = [],
  textField = 'text',
  dataItemKey = 'value',
  touched,
  validationMessage,
}) => {
  const showError = touched && validationMessage;
  return (
    <div className="k-form-field">
      <label>{label}</label>
      <div className="k-radio-list">
        {options.map((option) => (
          <RadioButton
            key={option[dataItemKey]}
            name={id}
            value={option[dataItemKey]}
            checked={value === option[dataItemKey]}
            label={option[textField]}
            onChange={(e) => onChange({ value: e.value })}
          />
        ))}
      </div>
      {showError && <div className="k-form-error">{validationMessage}</div>}
    </div>
  );
};

// Switch
const FormSwitch = ({
  value,
  onChange,
  label,
  id,
  touched,
  validationMessage,
}) => {
  const showError = touched && validationMessage;
  return (
    <div className="k-form-field">
      <label htmlFor={id}>{label}</label>
      <Switch
        id={id}
        checked={value}
        onChange={(e) => onChange({ value: e.value })}
      />
      {showError && <div className="k-form-error">{validationMessage}</div>}
    </div>
  );
};

// Slider
const FormSlider = ({
  value,
  onChange,
  label,
  id,
  min = 0,
  max = 100,
  step = 1,
  touched,
  validationMessage,
}) => {
  const showError = touched && validationMessage;
  return (
    <div className="k-form-field">
      <label htmlFor={id}>{label}</label>
      <Slider
        id={id}
        value={value}
        onChange={(e) => onChange({ value: e.value })}
        min={min}
        max={max}
        step={step}
      />
      {showError && <div className="k-form-error">{validationMessage}</div>}
    </div>
  );
};

// Range Slider
const FormRangeSlider = ({
  value = [0, 100],
  onChange,
  label,
  id,
  min = 0,
  max = 100,
  step = 1,
  touched,
  validationMessage,
}) => {
  const showError = touched && validationMessage;
  return (
    <div className="k-form-field">
      <label htmlFor={id}>{label}</label>
      <RangeSlider
        id={id}
        value={value}
        onChange={(e) => onChange({ value: e.value })}
        min={min}
        max={max}
        step={step}
      />
      {showError && <div className="k-form-error">{validationMessage}</div>}
    </div>
  );
};

// Rating
const FormRating = ({
  value,
  onChange,
  label,
  id,
  min = 1,
  max = 5,
  touched,
  validationMessage,
}) => {
  const showError = touched && validationMessage;
  return (
    <div className="k-form-field">
      <label htmlFor={id}>{label}</label>
      <Rating
        id={id}
        value={value}
        onChange={(e) => onChange({ value: e.value })}
        min={min}
        max={max}
      />
      {showError && <div className="k-form-error">{validationMessage}</div>}
    </div>
  );
};

// Color Picker
const FormColorPicker = ({
  value,
  onChange,
  label,
  id,
  options = [],
  touched,
  validationMessage,
}) => {
  const showError = touched && validationMessage;
  return (
    <div className="k-form-field">
      <label htmlFor={id}>{label}</label>
      <ColorPicker
        id={id}
        value={value}
        onChange={(e) => onChange({ value: e.value })}
        palette={options.length > 0 ? options : undefined}
      />
      {showError && <div className="k-form-error">{validationMessage}</div>}
    </div>
  );
};

// MultiSelect
const FormMultiSelect = ({
  value,
  onChange,
  label,
  id,
  options = [],
  textField = 'text',
  dataItemKey = 'value',
  touched,
  validationMessage,
}) => {
  const showError = touched && validationMessage;
  const data = useMemo(() => options || [], [options]);

  const selectedItems = Array.isArray(value)
    ? data.filter((item) => value.includes(item[dataItemKey]))
    : [];

  return (
    <div className="k-form-field">
      <label htmlFor={id}>{label}</label>
      <MultiSelect
        id={id}
        data={data}
        value={selectedItems}
        textField={textField}
        dataItemKey={dataItemKey}
        onChange={(e) => {
          onChange({
            value: e.value ? e.value.map((item) => item[dataItemKey]) : [],
          });
        }}
      />
      {showError && <div className="k-form-error">{validationMessage}</div>}
    </div>
  );
};

// DropDownList (select)
const FormDropDown = ({
  value,
  onChange,
  label,
  id,
  options = [],
  textField = 'text',
  dataItemKey = 'value',
  touched,
  validationMessage,
}) => {
  const showError = touched && validationMessage;

  const selected =
    value != null
      ? options.find((opt) => opt[dataItemKey] === value) || null
      : null;

  return (
    <div className="k-form-field">
      <label htmlFor={id}>{label}</label>
      <DropDownList
        id={id}
        data={options}
        value={selected}
        textField={textField}
        dataItemKey={dataItemKey}
        onChange={(e) =>
          onChange({ value: e.value ? e.value[dataItemKey] : '' })
        }
      />
      {showError && <div className="k-form-error">{validationMessage}</div>}
    </div>
  );
};

// ComboBox
const FormComboBox = ({
  value,
  onChange,
  label,
  id,
  options = [],
  textField = 'text',
  dataItemKey = 'value',
  touched,
  validationMessage,
}) => {
  const showError = touched && validationMessage;

  const selected =
    value != null
      ? options.find((opt) => opt[dataItemKey] === value) || null
      : null;

  return (
    <div className="k-form-field">
      <label htmlFor={id}>{label}</label>
      <ComboBox
        id={id}
        data={options}
        value={selected}
        textField={textField}
        dataItemKey={dataItemKey}
        onChange={(e) =>
          onChange({ value: e.value ? e.value[dataItemKey] : '' })
        }
      />
      {showError && <div className="k-form-error">{validationMessage}</div>}
    </div>
  );
};

// AutoComplete
const FormAutoComplete = ({
  value,
  onChange,
  label,
  id,
  options = [],
  textField = 'text',
  touched,
  validationMessage,
}) => {
  const showError = touched && validationMessage;
  return (
    <div className="k-form-field">
      <label htmlFor={id}>{label}</label>
      <AutoComplete
        id={id}
        data={options.map((opt) => opt[textField])}
        value={value}
        onChange={(e) => onChange({ value: e.value })}
      />
      {showError && <div className="k-form-error">{validationMessage}</div>}
    </div>
  );
};

// File Upload (file or imageupload)
const FormUpload = ({
  value,
  onChange,
  label,
  id,
  onImageUpload,
  touched,
  validationMessage,
}) => {
  const showError = touched && validationMessage;
  const files = Array.isArray(value) ? value : [];

  const handleChange = (e) => {
    onChange(e.newState);
    if (onImageUpload) {
      if (e.newState.length > 0 && e.newState[0].getRawFile) {
        const file = e.newState[0].getRawFile();
        const reader = new FileReader();
        reader.onload = (ev) => onImageUpload(ev.target.result);
        reader.readAsDataURL(file);
      } else {
        onImageUpload(null);
      }
    }
  };

  return (
    <div className="k-form-field">
      <label htmlFor={id}>{label}</label>
      <Upload
        id={id}
        files={files}
        autoUpload={false}
        multiple={false}
        showActionButtons={false}
        onAdd={handleChange}
        onRemove={handleChange}
      />
      {showError && <div className="k-form-error">{validationMessage}</div>}
    </div>
  );
};

// ---------------------------
// Main FormPreview Component
// ---------------------------

export default function FormPreview({ fields = [], title = '' }) {
  const normalizedFields = useMemo(() => {
    return fields.map((field) => {
      const normalizedField = { ...field };

      if (
        (field.type === 'multiselect' ||
          field.type === 'select' ||
          field.type === 'radiogroup' ||
          field.type === 'checkboxgroup' ||
          field.type === 'combobox' ||
          field.type === 'autocomplete') &&
        Array.isArray(field.options)
      ) {
        const isStringArray = field.options.every(
          (opt) => typeof opt === 'string'
        );
        if (isStringArray) {
          normalizedField.options = field.options.map((opt) => ({
            text: opt,
            value: opt,
          }));
        }
      }

      if (
        field.type === 'time' &&
        field.value &&
        typeof field.value === 'string'
      ) {
        const date = new Date(field.value);
        if (!isNaN(date)) {
          const intl = new IntlService('en');
          normalizedField.value = intl.formatDate(date, 'HH:mm');
        } else if (!/^\d{2}:\d{2}$/.test(field.value)) {
          normalizedField.value = '';
        }
      }

      if (field.type === 'multiselect' || field.type === 'checkboxgroup') {
        normalizedField.value = Array.isArray(field.value) ? field.value : [];
      } else if (field.type === 'rangeslider') {
        normalizedField.value =
          Array.isArray(field.value) && field.value.length === 2
            ? field.value
            : [field.min ?? 0, field.max ?? 100];
      } else if (field.type === 'file' || field.type === 'imageupload') {
        normalizedField.value = Array.isArray(field.value) ? field.value : [];
      } else if (
        field.type === 'number' ||
        field.type === 'slider' ||
        field.type === 'rating'
      ) {
        normalizedField.value =
          field.value != null ? Number(field.value) : field.min ?? 0;
      } else if (field.type === 'colorpicker') {
        normalizedField.value = field.value ?? '#000000';
        normalizedField.options = field.options ?? [
          '#000000',
          '#ffffff',
          '#ff0000',
          '#00ff00',
          '#0000ff',
        ];
      } else if (field.type === 'switch' || field.type === 'checkbox') {
        normalizedField.value = Boolean(field.value);
      } else if (field.value == null) {
        normalizedField.value = '';
      }

      return normalizedField;
    });
  }, [JSON.stringify(fields)]);

  const initialValues = useMemo(() => {
    return normalizedFields.reduce(
      (acc, field) => ({
        ...acc,
        [field.id]: field.value,
      }),
      {}
    );
  }, [normalizedFields]);

  const intl = new IntlService('en');

  const handleSubmit = (data) => {
    const formattedData = Object.keys(data).reduce((acc, key) => {
      acc[key] = data[key];
      return acc;
    }, {});
    console.log('Form submitted:', formattedData);
  };

  return (
    <IntlProvider locale="en">
      <div className="k-form-container">
        <h3>{title}</h3>
        <Form
          initialValues={initialValues}
          onSubmit={handleSubmit}
          render={(formProps) => (
            <FormElement>
              {normalizedFields.map((field) => {
                let Component;
                switch (field.type) {
                  case 'text':
                  case 'email':
                  case 'password':
                  case 'textarea':
                  case 'maskedtext':
                  case 'date':
                  case 'time':
                    Component = FormInput;
                    break;
                  case 'number':
                    Component = FormNumericInput;
                    break;
                  case 'checkbox':
                    Component = FormCheckbox;
                    break;
                  case 'checkboxgroup':
                    Component = FormCheckboxGroup;
                    break;
                  case 'radiogroup':
                    Component = FormRadioGroup;
                    break;
                  case 'switch':
                    Component = FormSwitch;
                    break;
                  case 'slider':
                    Component = FormSlider;
                    break;
                  case 'rangeslider':
                    Component = FormRangeSlider;
                    break;
                  case 'rating':
                    Component = FormRating;
                    break;
                  case 'colorpicker':
                    Component = FormColorPicker;
                    break;
                  case 'multiselect':
                    Component = FormMultiSelect;
                    break;
                  case 'select':
                    Component = FormDropDown;
                    break;
                  case 'combobox':
                    Component = FormComboBox;
                    break;
                  case 'autocomplete':
                    Component = FormAutoComplete;
                    break;
                  case 'file':
                  case 'imageupload':
                    Component = FormUpload;
                    break;
                  default:
                    Component = FormInput; // Fallback for unsupported types
                }

                const validator = (value) => {
                  if (!field.validation) return '';
                  for (let rule of field.validation) {
                    if (
                      rule === 'required' &&
                      (value === '' ||
                        value == null ||
                        (Array.isArray(value) && value.length === 0))
                    ) {
                      return 'Required';
                    }
                    if (rule.startsWith('minLength')) {
                      const len = parseInt(rule.split(':')[1], 10);
                      if (!value || value.length < len)
                        return `Min length ${len}`;
                    }
                    if (rule.startsWith('maxLength')) {
                      const len = parseInt(rule.split(':')[1], 10);
                      if (value && value.length > len)
                        return `Max length ${len}`;
                    }
                    if (
                      rule === 'email' &&
                      value &&
                      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
                    ) {
                      return 'Invalid email format';
                    }
                    if (rule === 'numeric' && value && isNaN(value)) {
                      return 'Must be a number';
                    }
                    if (
                      rule === 'date' &&
                      value &&
                      !/^\d{4}-\d{2}-\d{2}$/.test(value)
                    ) {
                      return 'Invalid date format (YYYY-MM-DD)';
                    }
                    if (
                      rule === 'time' &&
                      value &&
                      !/^\d{2}:\d{2}$/.test(value)
                    ) {
                      return 'Invalid time format (HH:mm)';
                    }
                    if (rule.startsWith('regex')) {
                      const regex = new RegExp(rule.split(':')[1]);
                      if (value && !regex.test(value.replace(/[()-\s]/g, ''))) {
                        return 'Invalid format';
                      }
                    }
                  }
                  return '';
                };

                const fieldData = field.options || field.data || [];
                const textField = field.textField || 'text';
                const dataItemKey = field.dataItemKey || 'value';

                let selectedValue = field.value;
                if (
                  field.type === 'multiselect' ||
                  field.type === 'checkboxgroup'
                ) {
                  selectedValue = Array.isArray(field.value)
                    ? fieldData.filter((item) =>
                        field.value.includes(item[dataItemKey])
                      )
                    : [];
                } else if (
                  field.type === 'select' ||
                  field.type === 'combobox'
                ) {
                  selectedValue =
                    field.value != null
                      ? fieldData.find(
                          (item) => item[dataItemKey] === field.value
                        ) || null
                      : null;
                }

                return (
                  <Field
                    key={field.id}
                    name={field.id}
                    label={field.label}
                    component={Component}
                    validator={validator}
                    options={fieldData}
                    textField={textField}
                    dataItemKey={dataItemKey}
                    type={field.type}
                    placeholder={field.placeholder}
                    mask={field.mask}
                    value={selectedValue}
                    min={field.min}
                    max={field.max}
                    step={field.step}
                  />
                );
              })}

              <div className="k-form-buttons k-justify-content-end">
                {' '}
                <Button
                  type="submit"
                  themeColor="primary"
                  disabled={!formProps.allowSubmit}
                >
                  Submit
                </Button>
                <Button onClick={formProps.onFormReset}>Reset</Button>
              </div>
            </FormElement>
          )}
        />
      </div>
    </IntlProvider>
  );
}
