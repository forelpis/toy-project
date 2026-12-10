import { redirect } from 'next/navigation'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { createClient } from '@/lib/supabase/server'

import { updateDisplayName } from './actions'

export default async function SettingsPage() {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const userId = data?.claims?.sub
  if (!userId) redirect('/auth/login?next=/settings')

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('email, display_name, created_at, updated_at')
    .eq('id', userId)
    .single()
  if (error) throw new Error(error.message)

  return (
    <main className="flex flex-1 justify-center px-6 py-16">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-lg font-medium">Settings</CardTitle>
          <CardDescription>Manage your profile.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={updateDisplayName} className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={profile.email} readOnly disabled />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="display_name">Display name</Label>
              <Input
                id="display_name"
                name="display_name"
                maxLength={50}
                defaultValue={profile.display_name ?? ''}
                key={profile.updated_at}
              />
            </div>
            <Button type="submit" className="w-full">
              Save
            </Button>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <dt>Created</dt>
              <dd data-testid="profile-created-at">{profile.created_at}</dd>
              <dt>Updated</dt>
              <dd data-testid="profile-updated-at">{profile.updated_at}</dd>
            </dl>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}
