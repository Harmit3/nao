// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ContextHubNewTest } from '@/components/context-hub/context-hub-new-test';

const mocks = vi.hoisted(() => ({
	canManageTests: true,
	upstream: null as { repo: string; branch: string } | null,
	isChecking: false,
}));

vi.mock('@/hooks/use-permissions', () => ({
	usePermissions: () => ({ canManageTests: mocks.canManageTests }),
}));

vi.mock('@/hooks/use-upstream-test-source', () => ({
	useUpstreamTestSource: () => [mocks.upstream, vi.fn(), mocks.isChecking],
}));

vi.mock('@/components/chat-messages/save-as-test-dialog', () => ({
	SaveAsTestDialog: ({
		draft,
		open,
		mode,
	}: {
		draft: { name: string; prompt: string; sql: string };
		open: boolean;
		mode: string;
	}) => (open ? <div role='dialog'>{JSON.stringify({ draft, mode })}</div> : null),
}));

describe('ContextHubNewTest', () => {
	beforeEach(() => {
		mocks.canManageTests = true;
		mocks.upstream = null;
		mocks.isChecking = false;
	});

	afterEach(cleanup);

	it('opens the existing creation form with an empty test draft', () => {
		render(<ContextHubNewTest />);
		fireEvent.click(screen.getByRole('button', { name: 'New test' }));

		expect(screen.getByRole('dialog').textContent).toBe(
			JSON.stringify({ draft: { name: '', prompt: '', sql: '', databaseId: null }, mode: 'create' }),
		);
	});

	it.each(['viewer', 'upstream', 'checking'] as const)('hides creation for %s', (state) => {
		mocks.canManageTests = state !== 'viewer';
		mocks.upstream = state === 'upstream' ? { repo: 'origin', branch: 'main' } : null;
		mocks.isChecking = state === 'checking';

		render(<ContextHubNewTest />);

		expect(screen.queryByRole('button', { name: 'New test' })).toBeNull();
	});
});
