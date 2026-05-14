const RUBY_API_BASE_URL = process.env.NEXT_PUBLIC_RUBY_API_URL || 'http://localhost:4567';

export async function fetchRubyDestinations() {
  const response = await fetch(`${RUBY_API_BASE_URL}/api/destinations`, {
    next: { revalidate: 60 }
  });

  if (!response.ok) {
    throw new Error('Failed to fetch Ruby API destinations');
  }

  return response.json();
}
