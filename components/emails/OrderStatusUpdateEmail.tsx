import { Section, Text, Button } from "react-email";
import * as React from "react";
import { BaseEmailLayout, styles, colors } from "./BaseEmailLayout";
import { getBaseUrl } from "@/lib/utils";
import { STORE_POLICIES } from "@/lib/config/store";
import type { OrderStatus } from "@/lib/models/Order";

// ==========================================
// ORDER STATUS UPDATE EMAIL
// ==========================================
// Sent when an admin updates order status (e.g. paid → shipped → delivered).
// Displays a visual status badge and contextual message.

interface OrderStatusUpdateEmailProps {
  orderId: string;
  customerName: string;
  newStatus: OrderStatus;
  email: string;
}

/** Maps order statuses to human-readable labels and colors */
const STATUS_CONFIG: Record<
  string,
  { label: string; color: string; bgColor: string; message: string }
> = {
  shipped: {
    label: "Shipped",
    color: "#1d4ed8",
    bgColor: "#dbeafe",
    message:
      "Your order has been shipped and is on its way. You can check the latest delivery status anytime from your account.",
  },
  delivered: {
    label: "Delivered",
    color: colors.emerald700,
    bgColor: "#d1fae5",
    message: `Your order has been delivered. If you need assistance with an item or would like to initiate a return within ${STORE_POLICIES.returnWindowDays} days, reply to this email or visit our support page.`,
  },
};

/** Formats an order ID as the short display hash (e.g. #OD-1CE88C) */
function formatOrderId(id: string): string {
  return `#OD-${id.slice(-6).toUpperCase()}`;
}

const BASE_URL = getBaseUrl();

export function OrderStatusUpdateEmail({
  orderId,
  customerName,
  newStatus,
}: OrderStatusUpdateEmailProps) {
  const config = STATUS_CONFIG[newStatus] || {
    label: newStatus,
    color: colors.slate700,
    bgColor: colors.slate100,
    message: "Your order status has been updated.",
  };

  return (
    <BaseEmailLayout
      previewText={`Order ${formatOrderId(orderId)} status: ${config.label}`}
    >
      {/* ── Status Badge ── */}
      <Section style={{ textAlign: "left" as const, margin: "0 0 20px" }}>
        <Text
          style={{
            ...styles.badge,
            color: config.color,
            backgroundColor: config.bgColor,
          }}
        >
          {config.label}
        </Text>
      </Section>

      {/* ── Greeting & Message ── */}
      <Text style={styles.heading}>
        Hi {customerName}, your order is {config.label.toLowerCase()}.
      </Text>
      <Text style={styles.paragraph}>{config.message}</Text>

      {/* ── Order Reference ── */}
      <Section
        style={{
          backgroundColor: colors.slate50,
          borderRadius: "8px",
          padding: "16px 20px",
          margin: "16px 0",
        }}
      >
        <Text
          style={{
            fontSize: "13px",
            color: colors.slate500,
            margin: "0 0 4px",
          }}
        >
          Order ID
        </Text>
        <Text
          style={{
            fontSize: "16px",
            fontWeight: 700,
            color: colors.slate900,
            margin: 0,
          }}
        >
          {formatOrderId(orderId)}
        </Text>
      </Section>

      {/* ── CTA Button ── */}
      <Section style={{ textAlign: "center" as const, margin: "28px 0 8px" }}>
        <Button href={`${BASE_URL}/account/orders`} style={styles.ctaButton}>
          View Order Details
        </Button>
      </Section>
    </BaseEmailLayout>
  );
}
