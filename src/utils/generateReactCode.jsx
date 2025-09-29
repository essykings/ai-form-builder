export function generateReactCode(title, fields, responsiveBreakpoints = [
  { minWidth: 0, maxWidth: 499, value: 1 },
  { minWidth: 500, value: 2 }
]) {
  // Define FieldWrapper
  const fieldWrapper = `
const FieldWrapper = ({ colSpan, className = '', children }) => (
  <div style={{ gridColumn: colSpan ? \`span \${colSpan}\` : 'auto' }} className={\`k-form-field \${className}\`}>
    {children}
  </div>
);
`;

  // Reusable field components for all supported types
  const reusableComponents = `
const FormInput = ({ validationMessage, touched, label, id, valid, disabled, hint, type, optional, colSpan, value, onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  let Editor = TextBox;
  if (type === 'email') Editor = TextBox;
  if (type === 'password') Editor = TextBox;
  const displayValue = value;
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Label editorId={id} editorValid={valid} editorDisabled={disabled} optional={optional}>{label}</Label>
      <Editor
        type={type}
        valid={valid}
        id={id}
        disabled={disabled}
        value={displayValue}
        onChange={(e) => onChange({ value: e.value })}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormDateInput = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, value, onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  const displayValue = value ? new Date(value) : null;
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Label editorId={id} editorValid={valid} editorDisabled={disabled} optional={optional}>{label}</Label>
      <DatePicker
        valid={valid}
        id={id}
        disabled={disabled}
        value={displayValue}
        onChange={(e) => onChange({ value: e.value ? e.value.toISOString().split('T')[0] : null })}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormTimeInput = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, value, onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  const parseTime = (timeStr) => {
    if (!timeStr) return null;
    const [hours, minutes] = timeStr.split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    return date;
  };
  const displayValue = value ? parseTime(value) : null;
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Label editorId={id} editorValid={valid} editorDisabled={disabled} optional={optional}>{label}</Label>
      <TimePicker
        valid={valid}
        id={id}
        disabled={disabled}
        value={displayValue}
        onChange={(e) => {
          const newValue = e.value
            ? \`\${e.value.getHours().toString().padStart(2, '0')}:\${e.value.getMinutes().toString().padStart(2, '0')}\`
            : null;
          onChange({ value: newValue });
        }}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormDateTimeInput = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, value, onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  const displayValue = value ? new Date(value) : null;
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Label editorId={id} editorValid={valid} editorDisabled={disabled} optional={optional}>{label}</Label>
      <DateTimePicker
        valid={valid}
        id={id}
        disabled={disabled}
        value={displayValue}
        onChange={(e) => onChange({ value: e.value ? e.value.toISOString().slice(0, 19) : null })}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormDateRangeInput = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, value, onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  const displayValue = value ? { start: new Date(value.start), end: new Date(value.end) } : { start: null, end: null };
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Label editorId={id} editorValid={valid} editorDisabled={disabled} optional={optional}>{label}</Label>
      <DateRangePicker
        valid={valid}
        id={id}
        disabled={disabled}
        value={displayValue}
        onChange={(e) => onChange({ value: { start: e.value.start ? e.value.start.toISOString().split('T')[0] : null, end: e.value.end ? e.value.end.toISOString().split('T')[0] : null } })}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormTextArea = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, value, onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Label editorId={id} editorValid={valid} editorDisabled={disabled} optional={optional}>{label}</Label>
      <TextArea
        valid={valid}
        id={id}
        disabled={disabled}
        value={value}
        onChange={(e) => onChange({ value: e.value })}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormMaskedInput = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, mask, value, onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Label editorId={id} editorValid={valid} editorDisabled={disabled} optional={optional}>{label}</Label>
      <MaskedTextBox
        valid={valid}
        id={id}
        disabled={disabled}
        mask={mask}
        value={value}
        onChange={(e) => onChange({ value: e.value })}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormNumeric = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, min, max, step, value, onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Label editorId={id} editorValid={valid} editorDisabled={disabled} optional={optional}>{label}</Label>
      <NumericTextBox
        valid={valid}
        id={id}
        disabled={disabled}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange({ value: e.value })}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormCheckbox = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, value, onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Checkbox
        valid={valid}
        id={id}
        disabled={disabled}
        checked={value}
        onChange={(e) => onChange({ value: e.value })}
        label={label}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormSwitch = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, value, onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Switch
        valid={valid}
        id={id}
        disabled={disabled}
        checked={value}
        onChange={(e) => onChange({ value: e.value })}
        onLabel={label}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormSlider = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, min, max, step, value, onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Label editorId={id} editorValid={valid} editorDisabled={disabled} optional={optional}>{label}</Label>
      <Slider
        valid={valid}
        id={id}
        disabled={disabled}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange({ value: e.value })}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormRangeSlider = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, min, max, step, value, onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  const displayValue = value || { start: min, end: max };
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Label editorId={id} editorValid={valid} editorDisabled={disabled} optional={optional}>{label}</Label>
      <RangeSlider
        valid={valid}
        id={id}
        disabled={disabled}
        min={min}
        max={max}
        step={step}
        value={displayValue}
        onChange={(e) => onChange({ value: e.value })}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormRating = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, min, max, value, onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Label editorId={id} editorValid={valid} editorDisabled={disabled} optional={optional}>{label}</Label>
      <Rating
        valid={valid}
        id={id}
        disabled={disabled}
        min={min || 1}
        max={max || 5}
        value={value}
        onChange={(e) => onChange({ value: e.value })}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormColorPicker = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, palette, value, onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Label editorId={id} editorValid={valid} editorDisabled={disabled} optional={optional}>{label}</Label>
      <ColorPicker
        valid={valid}
        id={id}
        disabled={disabled}
        view="palette"
        colors={palette}
        value={value}
        onChange={(e) => onChange({ value: e.value })}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormDropDown = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, data, textField, dataItemKey, value, onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  const selectedValue = data.find(item => item[dataItemKey] === value) || null;
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Label editorId={id} editorValid={valid} editorDisabled={disabled} optional={optional}>{label}</Label>
      <DropDownList
        valid={valid}
        id={id}
        disabled={disabled}
        data={data}
        textField={textField}
        dataItemKey={dataItemKey}
        value={selectedValue}
        onChange={(e) => onChange({ value: e.value ? e.value[dataItemKey] : null })}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormMultiSelect = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, data, textField, dataItemKey, value = [], onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  const selectedValues = data.filter(item => value.includes(item[dataItemKey]));
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Label editorId={id} editorValid={valid} editorDisabled={disabled} optional={optional}>{label}</Label>
      <MultiSelect
        valid={valid}
        id={id}
        disabled={disabled}
        data={data}
        textField={textField}
        dataItemKey={dataItemKey}
        value={selectedValues}
        onChange={(e) => onChange({ value: e.value.map(item => item[dataItemKey]) })}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormAutoComplete = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, data, value, onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Label editorId={id} editorValid={valid} editorDisabled={disabled} optional={optional}>{label}</Label>
      <AutoComplete
        valid={valid}
        id={id}
        disabled={disabled}
        data={data}
        value={value}
        onChange={(e) => onChange({ value: e.value })}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormComboBox = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, data, textField, dataItemKey, value, onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  const selectedValue = data.find(item => item[dataItemKey] === value) || null;
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Label editorId={id} editorValid={valid} editorDisabled={disabled} optional={optional}>{label}</Label>
      <ComboBox
        valid={valid}
        id={id}
        disabled={disabled}
        data={data}
        textField={textField}
        dataItemKey={dataItemKey}
        value={selectedValue}
        onChange={(e) => onChange({ value: e.value ? e.value[dataItemKey] : null })}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormRadioGroup = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, data, value, onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Label optional={optional}>{label}</Label>
      <RadioGroup
        valid={valid}
        disabled={disabled}
        data={data}
        value={value}
        onChange={(e) => onChange({ value: e.value })}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormCheckboxGroup = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, data, value = [], onChange, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  const handleChange = (itemValue) => {
    const newValue = value.includes(itemValue) ? value.filter(v => v !== itemValue) : [...value, itemValue];
    onChange({ value: newValue });
  };
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Label optional={optional}>{label}</Label>
      <div className="k-checkbox-list">
        {data.map((item, index) => (
          <Checkbox
            key={\`checkbox-\${id}-\${index}\`}
            label={item.label}
            checked={value.includes(item.value)}
            onChange={() => handleChange(item.value)}
            disabled={disabled}
            {...others}
          />
        ))}
      </div>
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};

const FormUpload = ({ validationMessage, touched, label, id, valid, disabled, hint, optional, colSpan, value = [], onChange, multiple = false, restrictions, ...others }) => {
  const showValidationMessage = touched && validationMessage;
  const showHint = !showValidationMessage && hint;
  const hintId = showHint ? \`\${id}_hint\` : '';
  const errorId = showValidationMessage ? \`\${id}_error\` : '';
  const onAdd = (event) => {
    onChange({ value: event.newState });
  };
  const onRemove = (event) => {
    onChange({ value: event.newState });
  };
  return (
    <FieldWrapper colSpan={colSpan} className="mb-4">
      <Label editorId={id} editorValid={valid} editorDisabled={disabled} optional={optional}>{label}</Label>
      <Upload
        valid={valid}
        id={id}
        disabled={disabled}
        batch={false}
        multiple={multiple}
        files={value}
        autoUpload={false}
        showActionButtons={false}
        onAdd={onAdd}
        onRemove={onRemove}
        restrictions={restrictions}
        aria-describedby={\`\${hintId} \${errorId}\`}
        {...others}
      />
      {showHint && <Hint id={hintId}>{hint}</Hint>}
      {showValidationMessage && <Error id={errorId}>{validationMessage}</Error>}
    </FieldWrapper>
  );
};
`;

  // Generate validators code
  let validatorsCode = '';
  fields.forEach(f => {
    if (f.validation && f.validation.length > 0) {
      let rules = [];
      f.validation.forEach(rule => {
        if (rule === 'required') {
          rules.push(`if (value == null || value === '' || (Array.isArray(value) && value.length === 0)) return "This field is required";`);
        } else if (rule === 'email') {
          rules.push(`if (value && !/^\\S+@\\S+\\.\\S+$/.test(value)) return "Invalid email address";`);
        } else if (rule === 'numeric') {
          rules.push(`if (value != null && isNaN(Number(value))) return "Must be a number";`);
        } else if (rule === 'date') {
          rules.push(`if (value && isNaN(Date.parse(value))) return "Invalid date format";`);
        } else if (rule.startsWith('minLength:')) {
          const len = parseInt(rule.split(':')[1], 10);
          rules.push(`if (value && value.length < ${len}) return "Minimum length is ${len}";`);
        } else if (rule.startsWith('maxLength:')) {
          const len = parseInt(rule.split(':')[1], 10);
          rules.push(`if (value && value.length > ${len}) return "Maximum length is ${len}";`);
        } else if (rule.startsWith('regex:')) {
          const pattern = rule.split(':')[1];
          rules.push(`if (value && !new RegExp('${pattern}').test(value)) return "Invalid format";`);
        }
      });
      validatorsCode += `
const ${f.id}Validator = (value) => {
  ${rules.join('\n  ')}
  return "";
};
`;
    }
  });

  // Map fields to component and attributes
  const fieldJSX = fields.map(f => {
    let component;
    let extraAttrs = '';
    let hint = f.placeholder ? `hint="${f.placeholder}"` : '';

    if (['text', 'email', 'password'].includes(f.type)) component = 'FormInput';
    else if (f.type === 'number') {
      component = 'FormNumeric';
      if (f.min != null) extraAttrs += ` min={${f.min}}`;
      if (f.max != null) extraAttrs += ` max={${f.max}}`;
      if (f.step != null) extraAttrs += ` step={${f.step}}`;
    }
    else if (f.type === 'textarea') component = 'FormTextArea';
    else if (f.type === 'maskedtext') {
      component = 'FormMaskedInput';
      if (f.mask) extraAttrs += ` mask="${f.mask}"`;
    }
    else if (f.type === 'date') component = 'FormDateInput';
    else if (f.type === 'time') component = 'FormTimeInput';
    else if (f.type === 'datetime') component = 'FormDateTimeInput';
    else if (f.type === 'daterange') component = 'FormDateRangeInput';
    else if (f.type === 'select' || f.type === 'combobox') {
      component = f.type === 'select' ? 'FormDropDown' : 'FormComboBox';
      const optionsData = JSON.stringify((f.options || []).map(opt => ({ text: opt, value: opt })));
      extraAttrs += ` data={${optionsData}} textField="text" dataItemKey="value"`;
    }
    else if (f.type === 'multiselect') {
      component = 'FormMultiSelect';
      const optionsData = JSON.stringify((f.options || []).map(opt => ({ text: opt, value: opt })));
      extraAttrs += ` data={${optionsData}} textField="text" dataItemKey="value"`;
    }
    else if (f.type === 'autocomplete') {
      component = 'FormAutoComplete';
      const optionsData = JSON.stringify(f.options || []);
      extraAttrs += ` data={${optionsData}}`;
    }
    else if (f.type === 'checkbox') component = 'FormCheckbox';
    else if (f.type === 'switch') component = 'FormSwitch';
    else if (f.type === 'slider') {
      component = 'FormSlider';
      if (f.min != null) extraAttrs += ` min={${f.min}}`;
      if (f.max != null) extraAttrs += ` max={${f.max}}`;
      if (f.step != null) extraAttrs += ` step={${f.step}}`;
    }
    else if (f.type === 'rangeslider') {
      component = 'FormRangeSlider';
      if (f.min != null) extraAttrs += ` min={${f.min}}`;
      if (f.max != null) extraAttrs += ` max={${f.max}}`;
      if (f.step != null) extraAttrs += ` step={${f.step}}`;
    }
    else if (f.type === 'rating') {
      component = 'FormRating';
      if (f.min != null) extraAttrs += ` min={${f.min}}`;
      if (f.max != null) extraAttrs += ` max={${f.max}}`;
    }
    else if (f.type === 'colorpicker') {
      component = 'FormColorPicker';
      if (f.palette) extraAttrs += ` palette={${JSON.stringify(f.palette)}}`;
    }
    else if (f.type === 'radiogroup') {
      component = 'FormRadioGroup';
      const optionsData = JSON.stringify((f.options || []).map(opt => ({ label: opt, value: opt })));
      extraAttrs += ` data={${optionsData}}`;
    }
    else if (f.type === 'checkboxgroup') {
      component = 'FormCheckboxGroup';
      const optionsData = JSON.stringify((f.options || []).map(opt => ({ label: opt, value: opt })));
      extraAttrs += ` data={${optionsData}}`;
    }
    else if (f.type === 'file' || f.type === 'imageupload') {
      component = 'FormUpload';
      let restrictions = '{}';
      if (f.type === 'imageupload') {
        restrictions = '{ allowedExtensions: [".jpg", ".jpeg", ".png", ".gif", ".bmp"] }';
      }
      extraAttrs += ` restrictions={${restrictions}}`;
    } else {
      // Default to text if unknown
      component = 'FormInput';
    }

    const validator = f.validation && f.validation.length ? `validator={${f.id}Validator}` : '';
    const optional = !f.required ? 'optional={true}' : '';
    const colSpan = f.colSpan ? `colSpan={${f.colSpan}}` : '';

    return `<Field
      key="${f.id}"
      name="${f.id}"
      component={${component}}
      label="${f.label}"
      type="${f.type}"
      ${hint}
      ${validator}
      ${optional}
      ${colSpan}
      ${extraAttrs}
    />`;
  }).join('\n      ');

  // Window width hook for responsive
  const windowWidthHook = `
const useWindowWidth = () => {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return width;
};
`;

  return `
import React, { useMemo, useState, useEffect } from "react";
import { Form, Field, FormElement } from "@progress/kendo-react-form";
import { Button } from "@progress/kendo-react-buttons";
import { TextBox, NumericTextBox, TextArea, MaskedTextBox, Checkbox, Switch, Slider, RangeSlider, Rating, ColorPicker, RadioGroup } from "@progress/kendo-react-inputs";
import { DropDownList, MultiSelect, ComboBox, AutoComplete } from "@progress/kendo-react-dropdowns";
import { Upload } from "@progress/kendo-react-upload";
import { DatePicker, TimePicker, DateTimePicker, DateRangePicker } from "@progress/kendo-react-dateinputs";
import { Error, Hint, Label } from "@progress/kendo-react-labels";
import "@progress/kendo-theme-default/dist/all.css";

${fieldWrapper}
${reusableComponents}
${validatorsCode}
${windowWidthHook}

const App = () => {
  const initialValues = ${JSON.stringify(fields.reduce((acc, f) => ({ ...acc, [f.id]: f.value }), {}))};
  const width = useWindowWidth();
  const columns = useMemo(() => {
    const breakpoints = ${JSON.stringify(responsiveBreakpoints)}.sort((a, b) => b.minWidth - a.minWidth);
    for (let bp of breakpoints) {
      if (width >= bp.minWidth && (!bp.maxWidth || width <= bp.maxWidth)) {
        return bp.value;
      }
    }
    return 1;
  }, [width]);
  const handleSubmit = (dataItem) => alert(JSON.stringify(dataItem, null, 2));

  return (
    <Form
      initialValues={initialValues}
      onSubmit={handleSubmit}
      render={(formRenderProps) => (
        <FormElement>
          <fieldset className="k-form-fieldset" style={{ display: 'grid', gridTemplateColumns: \`repeat(\${columns}, 1fr)\`, gap: '16px' }}>
            <legend className="k-form-legend">${title}</legend>
            ${fieldJSX}
          </fieldset>
          <div className="k-form-buttons">
            <Button type="submit" disabled={!formRenderProps.allowSubmit}>Submit</Button>
            <Button onClick={formRenderProps.onFormReset}>Reset</Button>
          </div>
        </FormElement>
      )}
    />
  );
};

export default App;
`;
}