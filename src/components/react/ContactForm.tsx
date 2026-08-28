import { useState } from 'react';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactForm() {
    const [status, setStatus] = useState<Status>('idle');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        const name = String(data.get('name') || '').trim();
        const email = String(data.get('email') || '').trim();
        const message = String(data.get('message') || '').trim();

        if (!name || !email || !message) {
            setStatus('error');
            setError('Please fill in your name, email and message.');
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setStatus('error');
            setError('Please enter a valid email address.');
            return;
        }

        setStatus('submitting');
        setError('');

        // Demo submission — replace with your form endpoint when available.
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setStatus('success');
        form.reset();
    };

    return (
        <form class="contact-form" onSubmit={handleSubmit} noValidate>
            <div class="form-field">
                <label class="form-label" for="cf-name">
                    Name
                </label>
                <input
                    class="form-input"
                    id="cf-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    autocomplete="name"
                    required
                />
            </div>

            <div class="form-field">
                <label class="form-label" for="cf-email">
                    Email
                </label>
                <input
                    class="form-input"
                    id="cf-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    autocomplete="email"
                    required
                />
            </div>

            <div class="form-field">
                <label class="form-label" for="cf-message">
                    Message
                </label>
                <textarea
                    class="form-input form-textarea"
                    id="cf-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project or opportunity…"
                    required
                />
            </div>

            <div class="form-status" aria-live="polite">
                {status === 'error' && (
                    <p class="form-message form-message-error" role="alert">
                        {error}
                    </p>
                )}
                {status === 'success' && (
                    <p class="form-message form-message-success" role="status">
                        Thanks — your message is ready to go. I'll reply as soon as I can.
                    </p>
                )}
            </div>

            <button class="btn btn-primary form-submit" type="submit" disabled={status === 'submitting'}>
                {status === 'submitting' ? (
                    <>
                        <span class="spinner" aria-hidden="true" />
                        Sending…
                    </>
                ) : (
                    <>Send message <span data-icon aria-hidden="true">↗</span></>
                )}
            </button>
        </form>
    );
}