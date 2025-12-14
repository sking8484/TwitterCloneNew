module Mutations
  class SignInUser < BaseMutation
    null true

    argument :credentials, Types::AuthProviderCredentialsInput, required: false

    field :token, String, null: true
    field :user, Types::UserType, null: true

    def resolve(credentials: nil)
      return unless credentials

      user = User.find_by_email(credentials[:email])

      return unless user

      return unless user.authenticate(credentials[:password])

      payload = { exp: Time.now.to_i + 600000, jti: '1234', user_id: user.id }
      header = { kid: 'hmac'}

      token = JWT::Token.new(payload: payload, header: header)
      token.sign!(algorithm: 'HS256', key: "1")

      {user: user, token: token.jwt}

    
    end
  end
end
