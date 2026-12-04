// Passes a field's ids and invalid state from FormField to the control inside it.
import { createContext, useContext } from 'react';

const FormFieldContext = createContext({});

export const FormFieldProvider = FormFieldContext.Provider;
export const useFormField = () => useContext(FormFieldContext);
