import { Plus } from 'lucide-react';
import { useState } from 'react';

import { SaveAsTestDialog } from '@/components/chat-messages/save-as-test-dialog';
import { Button } from '@/components/ui/button';
import { usePermissions } from '@/hooks/use-permissions';
import { useUpstreamTestSource } from '@/hooks/use-upstream-test-source';

const EMPTY_TEST_DRAFT = { name: '', prompt: '', sql: '', databaseId: null };

export function ContextHubNewTest() {
	const { canManageTests } = usePermissions();
	const [upstream, , isCheckingUpstream] = useUpstreamTestSource();
	const [open, setOpen] = useState(false);

	if (!canManageTests || upstream || isCheckingUpstream) {
		return null;
	}

	return (
		<>
			<Button
				type='button'
				size='sm'
				variant='outline'
				className='h-7 gap-1.5 text-xs'
				onClick={() => setOpen(true)}
			>
				<Plus className='size-3.5' />
				New test
			</Button>
			<SaveAsTestDialog draft={EMPTY_TEST_DRAFT} open={open} onOpenChange={setOpen} mode='create' />
		</>
	);
}
