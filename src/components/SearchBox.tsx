export default function SearchBox({ value, onChange }: { value: string; onChange: (v: string) => void }) {
    return (
        <label className='block'>
            <span className='sr-only'>Search servers on this page</span>
            <input type='search' value={value} onChange={(e) => onChange(e.currentTarget.value)} placeholder='Search servers...' className='h-11 w-full rounded-lg border border-input-border bg-input px-3 text-sm' />
        </label>
    );
}
