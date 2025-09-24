"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function PlayerFormsPage() {
  const [forms, setForms] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [activeFormId, setActiveFormId] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/player/forms', { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data?.error || 'Failed to load forms');
      setForms(data.forms || []);
    } catch (e: any) {
      setError(e?.message || 'Failed to load forms');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const startForm = (form: any) => {
    setActiveFormId(form.id);
    const init: Record<string, any> = {};
    (form.fields || []).forEach((f: any) => { init[f.name] = ''; });
    setAnswers(init);
  };

  const submitForm = async () => {
    if (!activeFormId) return;
    try {
      const res = await fetch(`/api/player/forms/${activeFormId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data?.error || 'Failed to submit');
      setActiveFormId(null);
      setAnswers({});
      load();
    } catch (e: any) {
      alert(e?.message || 'Failed to submit');
    }
  };

  const activeForm = forms.find((f) => f.id === activeFormId);

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <h1 className="text-2xl font-bold">player-forms</h1>
      <p className="text-muted-foreground">Forms requested by your coach will appear here.</p>

      {error && <p className="text-sm text-red-500">{error}</p>}
      {loading && <p>Loading...</p>}

      {!activeForm && (
        <div className="grid gap-4">
          {forms.length === 0 && <p className="text-sm text-muted-foreground">No forms at the moment.</p>}
          {forms.map((form) => (
            <Card key={form.id}>
              <CardHeader>
                <CardTitle>{form.title}</CardTitle>
                <CardDescription>Requested on {new Date(form.createdAt).toLocaleString()}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button onClick={() => startForm(form)}>Open Form</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeForm && (
        <Card>
          <CardHeader>
            <CardTitle>{activeForm.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {(activeForm.fields || []).map((f: any) => (
                <div key={f.name} className="grid gap-2">
                  <Label htmlFor={f.name}>{f.label}</Label>
                  {f.type === 'textarea' ? (
                    <Textarea id={f.name} value={answers[f.name] ?? ''} onChange={(e) => setAnswers({ ...answers, [f.name]: e.target.value })} />
                  ) : (
                    <Input id={f.name} type={f.type === 'number' ? 'number' : 'text'} value={answers[f.name] ?? ''} onChange={(e) => setAnswers({ ...answers, [f.name]: e.target.value })} />
                  )}
                </div>
              ))}
              <div className="flex gap-2 justify-end">
                <Button variant="secondary" onClick={() => setActiveFormId(null)}>Cancel</Button>
                <Button onClick={submitForm}>Submit</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
