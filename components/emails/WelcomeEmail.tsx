import { Section, Text, Button } from "react-email";
import * as React from "react";
import { BaseEmailLayout, styles, colors } from "./BaseEmailLayout";
import { getBaseUrl } from "@/lib/utils";
import { STORE_POLICIES } from "@/lib/config/store";

// ==========================================
// WELCOME EMAIL
// ==========================================
// Sent upon new user registration.

interface WelcomeEmailProps {
  name: string;
}

const HIGHLIGHTS = [
  {
    title: `Free Shipping Over ${STORE_POLICIES.freeShippingThresholdLabel}`,
    description: `Flat ${STORE_POLICIES.standardShippingCostLabel} standard rate on orders under ${STORE_POLICIES.freeShippingThresholdLabel}`,
  },
  {
    title: `${STORE_POLICIES.returnWindowDays}-Day Returns`,
    description: `Full refund on unused items returned within ${STORE_POLICIES.returnWindowDays} days`,
  },
  {
    title: STORE_POLICIES.defaultWarranty,
    description: "Coverage against manufacturing and material defects",
  },
];

const BASE_URL = getBaseUrl();

export function WelcomeEmail({ name }: WelcomeEmailProps) {
  return (
    <BaseEmailLayout previewText={`Welcome to OdysseyCart, ${name}.`}>
      {/* ── Greeting ── */}
      <Text style={styles.heading}>Welcome to OdysseyCart</Text>
      <Text style={styles.paragraph}>
        Hi {name}, thank you for creating an account with us. From your account
        dashboard you can save shipping addresses, manage your wishlist, and
        track orders from checkout to delivery.
      </Text>

      {/* ── Store Commitments ── */}
      <Section style={{ margin: "24px 0" }}>
        {HIGHLIGHTS.map((item, index) => (
          <Section
            key={index}
            style={{
              padding: "12px 16px",
              backgroundColor: index % 2 === 0 ? colors.slate50 : colors.white,
              borderRadius: "8px",
              marginBottom: "4px",
            }}
          >
            <Text
              style={{ margin: 0, fontSize: "14px", color: colors.slate900 }}
            >
              <strong>{item.title}</strong>
              <span style={{ color: colors.slate500 }}>
                {": "}
                {item.description}
              </span>
            </Text>
          </Section>
        ))}
      </Section>

      {/* ── CTA Button ── */}
      <Section style={{ textAlign: "center" as const, margin: "28px 0 8px" }}>
        <Button href={`${BASE_URL}/items`} style={styles.ctaButton}>
          Browse the Catalog
        </Button>
      </Section>
    </BaseEmailLayout>
  );
}
