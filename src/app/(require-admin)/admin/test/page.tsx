import { OrdersApiTester } from "./orders-api-tester";
import { BodyText, MutedText } from "@/components/typography";

export const metadata = {
  title: "Orders API test",
};

export default function TestPage() {
  return (
    <main className="space-y-6 p-6">
      <div className="space-y-1">
        <BodyText >Orders API test</BodyText>
        <MutedText>
          Call the Express orders endpoints with the logged-in admin&apos;s
          Auth0 access token. If token errors appear, log out and log back in
          so Auth0 can issue a token for the Express API.
        </MutedText>
      </div>
      <OrdersApiTester />
    </main>
  );
}