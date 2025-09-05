/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  AppProvider,
  Card,
  TextField,
  FormLayout,
  Select,
  Page,
  Layout,
  DataTable,
  InlineError,
  Button,
} from "@shopify/polaris";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import "@shopify/polaris/build/esm/styles.css";

const i18n = {
  en: {
    Polaris: {
      Common: {
        submit: "Save",
        cancel: "Cancel",
        save: "Save",
        delete: "Delete",
        edit: "Edit",
      },
    },
  },
};

function App() {
  const defaultOptions = [
    {
      title: "Single",
      subtitle: "Standard price",
      label: "",
      quantity: 1,
      discountType: "none",
      amount: "",
    },
    {
      title: "Duo",
      subtitle: "Save 10%",
      label: "Popular",
      quantity: 2,
      discountType: "percent",
      amount: "10",
    },
  ];

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      campaign: "",
      title: "",
      description: "",
      options: defaultOptions,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "options",
  });

  const options = watch("options");
  const formTitle = watch("title");
  const description = watch("description");

  const discountTypes = [
    { label: "None", value: "none" },
    { label: "% discount", value: "percent" },
    { label: "Discount / each", value: "each" },
  ];

  const previewRows = options.map((opt: any) => [
    opt.title,
    discountTypes.find((d) => d.value === opt.discountType)?.label || "",
    opt.quantity,
    opt.amount
      ? `${opt.amount}${
          opt.discountType === "percent"
            ? " %"
            : opt.discountType === "each"
            ? " $"
            : ""
        }`
      : "",
  ]);

  const onSubmit = () => {
    alert("Success!");
    reset({
      campaign: "",
      title: "",
      description: "",
      options: defaultOptions,
    });
  };

  const handleAddOption = () => {
    append({
      title: "",
      subtitle: "",
      label: "",
      quantity: 1,
      discountType: "none",
      amount: "",
    });
  };
  return (
    <AppProvider i18n={i18n}>
      <Page title="Create volume discount">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-2 gap-4">
            <Layout>
              <Layout.Section>
                <Card>
                  <p
                    style={{
                      fontWeight: 800,
                      fontSize: 18,
                    }}
                    className="pb-4"
                  >
                    General
                  </p>
                  <FormLayout>
                    <Controller
                      name="campaign"
                      control={control}
                      rules={{ required: "Campaign Name is required" }}
                      render={({ field }) => (
                        <TextField
                          label="Campaign"
                          {...field}
                          error={errors.campaign?.message}
                          autoComplete="off"
                        />
                      )}
                    />
                    <Controller
                      name="title"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          label="Title"
                          {...field}
                          autoComplete="off"
                        />
                      )}
                    />
                    <Controller
                      name="description"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          label="Description"
                          {...field}
                          autoComplete="off"
                        />
                      )}
                    />
                  </FormLayout>
                </Card>

                <Card padding={{ lg: "0" }}>
                  <p
                    className="p-4"
                    style={{
                      fontWeight: 800,
                      fontSize: 18,
                      paddingBottom: 16,
                    }}
                  >
                    Volume discount rule
                  </p>
                  {fields.map((item, idx) => (
                    <div key={item.id} className="border-t pb-16">
                      <div className="">
                        <div className="w-28 bg-orange-600 text-white text-center py-1.5 rounded-br-lg">
                          OPTION {idx + 1}
                        </div>
                        <div className="px-10">
                          <div className="flex justify-end">
                            <Button
                              onClick={() => remove(idx)}
                              disabled={fields.length <= 1}
                            >
                              🗑️
                            </Button>
                          </div>

                          <FormLayout>
                            <div className="grid grid-cols-3 gap-10">
                              <Controller
                                name={`options.${idx}.title`}
                                control={control}
                                rules={{ required: "Title is required" }}
                                render={({ field }) => (
                                  <TextField
                                    label="Title"
                                    {...field}
                                    error={
                                      errors.options?.[idx]?.title?.message
                                    }
                                    autoComplete="off"
                                  />
                                )}
                              />
                              <Controller
                                name={`options.${idx}.subtitle`}
                                control={control}
                                render={({ field }) => (
                                  <TextField
                                    label="Subtitle"
                                    {...field}
                                    autoComplete="off"
                                  />
                                )}
                              />
                              <Controller
                                name={`options.${idx}.label`}
                                control={control}
                                render={({ field }) => (
                                  <TextField
                                    label="Label (optional)"
                                    {...field}
                                    autoComplete="off"
                                  />
                                )}
                              />
                              <Controller
                                name={`options.${idx}.quantity`}
                                control={control}
                                rules={{
                                  required: "Quantity is required",
                                  validate: (v) =>
                                    !isNaN(Number(v)) || "Must be a number",
                                }}
                                render={({ field }) => (
                                  <TextField
                                    label="Quantity"
                                    type="number"
                                    {...field}
                                    value={String(field.value ?? "")}
                                    error={
                                      errors.options?.[idx]?.quantity?.message
                                    }
                                    autoComplete="off"
                                  />
                                )}
                              />
                              <Controller
                                name={`options.${idx}.discountType`}
                                control={control}
                                render={({ field }) => (
                                  <Select
                                    label="Discount type"
                                    options={discountTypes}
                                    {...field}
                                  />
                                )}
                              />
                              {options[idx].discountType !== "none" && (
                                <Controller
                                  name={`options.${idx}.amount`}
                                  control={control}
                                  rules={{
                                    required: "Amount is required",
                                    validate: (v) =>
                                      !isNaN(Number(v)) || "Must be a number",
                                  }}
                                  render={({ field }) => (
                                    <TextField
                                      label="Amount"
                                      type="number"
                                      suffix={
                                        options[idx].discountType === "percent"
                                          ? "%"
                                          : options[idx].discountType === "each"
                                          ? "$"
                                          : ""
                                      }
                                      {...field}
                                      error={
                                        errors.options?.[idx]?.amount?.message
                                      }
                                      autoComplete="off"
                                    />
                                  )}
                                />
                              )}
                            </div>
                          </FormLayout>
                        </div>
                      </div>
                    </div>
                  ))}
                  {errors.options?.message && (
                    <InlineError
                      message={errors.options.message}
                      fieldID="options"
                    />
                  )}

                  <div className="border-t py-4 px-4">
                    <button
                      onClick={handleAddOption}
                      className="bg-orange-600 text-white w-full py-2 rounded font-semibold flex items-center justify-center gap-1 cursor-pointer hover:opacity-70 duration-300"
                    >
                      <div className="bg-white text-orange-600 h-4 w-4 flex justify-between items-center text-center rounded-full">
                        <span className="relative left-1 -top-[1px]">+</span>
                      </div>
                      Add option
                    </button>
                  </div>
                </Card>
              </Layout.Section>
            </Layout>
            <Layout>
              <Layout.Section>
                <Card>
                  <p
                    style={{
                      fontWeight: 800,
                      fontSize: 18,
                    }}
                    className="pb-4"
                  >
                    Preview
                  </p>
                  <div style={{ padding: 16 }}>
                    <div className="font-bold mb-2 text-center text-xl">
                      {formTitle}
                    </div>
                    <div className="text-start">{description}</div>
                    <DataTable
                      columnContentTypes={["text", "text", "numeric", "text"]}
                      headings={[
                        "Title",
                        "Discount Type",
                        "Quantity",
                        "Amount",
                      ]}
                      rows={previewRows}
                    />
                  </div>
                </Card>

                <div className="flex justify-end pt-4">
                  <Button
                    submit
                    disabled={
                      !watch("campaign") ||
                      !watch("title") ||
                      !options ||
                      options.length === 0
                    }
                  >
                    Save
                  </Button>
                </div>
              </Layout.Section>
            </Layout>
          </div>
        </form>
      </Page>
    </AppProvider>
  );
}

export default App;
