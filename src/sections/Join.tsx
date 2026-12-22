import {useState, type FormEvent} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Grid} from '@astryxdesign/core/Grid';
import {VStack} from '@astryxdesign/core/Stack';
import {Heading, Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Band} from '../Band';

export function Join() {
  const [first, setFirst] = useState('');
  const [last, setLast] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  // TODO before launch: send signups to the party's mailing list service.
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setMessage(
      /^\S+@\S+\.\S+$/.test(email)
        ? 'This is a design preview, so your signup wasn’t sent.'
        : 'Enter an email address, such as name@example.com.',
    );
  };

  return (
    <Band id="join">
      <Grid columns={{minWidth: 320, max: 2}} gap={10}>
        <VStack gap={4}>
          <Heading level={2} textWrap="balance">Hear from us first</Heading>
          <Text as="p" size="lg" color="secondary">
            Get event dates, voting deadlines and ways to volunteer by email.
          </Text>
        </VStack>
        <form onSubmit={submit} noValidate>
          <VStack gap={4} hAlign="stretch">
            <Grid columns={{minWidth: 180, max: 2}} gap={4}>
              <TextInput id="first-name" label="First name" size="lg" value={first} onChange={setFirst} autoComplete="given-name" />
              <TextInput id="last-name" label="Last name" size="lg" value={last} onChange={setLast} autoComplete="family-name" />
            </Grid>
            <TextInput id="email" label="Email" type="email" size="lg" isRequired value={email} onChange={setEmail} autoComplete="email" />
            <Button label="Join the mailing list" type="submit" variant="primary" size="lg" />
            <Text as="p" role="status">{message}</Text>
          </VStack>
        </form>
      </Grid>
    </Band>
  );
}
