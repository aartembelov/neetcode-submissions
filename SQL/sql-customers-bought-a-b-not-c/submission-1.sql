SELECT DISTINCT c.customer_id, c.customer_name FROM customers AS c
JOIN orders AS o ON c.customer_id = o.customer_id
WHERE 1=1 
AND EXISTS (
    SELECT 1 FROM orders AS o
    WHERE c.customer_id = o.customer_id AND o.product_name = 'A'
) 
AND EXISTS (
    SELECT 1 FROM orders AS o
    WHERE c.customer_id = o.customer_id AND o.product_name = 'B'
) 
AND NOT EXISTS (
    SELECT 1 FROM orders AS o
    WHERE c.customer_id = o.customer_id AND o.product_name = 'C'
)
ORDER BY c.customer_name;