# Stage 1

## Approach

I used a simple in-memory priority approach.

Each notification is ranked using:

- type weight
- recency

Weights:

- Placement = 3
- Result = 2
- Event = 1

If two notifications have the same type priority, the newer one comes first.

## Top 10 handling

For this submission, I sort the notifications and return the first `n` items.

If notifications keep growing in real production use, this can be improved using a min-heap of size `n` so updates stay efficient.

