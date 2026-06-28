# Login Page Notes

This page is a controlled React login form.

## What it does

- Stores `email`, `password`, and `rememberMe` in component state.
- Updates state on every input change with one shared handler.
- Prevents the default form submit behavior.
- Logs the submitted form data to the console.
- Shows a temporary submitting state and a success message.

## Main flow

1. The form starts with `INITIAL_FORM_DATA`.
2. `handleChange` updates the matching field in state.
3. `handleSubmit` prevents refresh and builds the payload.
4. The component simulates an async wait.
5. The UI shows success feedback after the wait finishes.

## Accessibility

- Labels are connected with `htmlFor`.
- Validation state uses `aria-invalid` and `aria-describedby`.
- Status updates use `role="status"` and `aria-live="polite"`.